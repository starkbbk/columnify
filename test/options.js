var test = require('tape')
var columnify = require('../')

test('options can be frozen and reused', function(t) {
  var options = Object.freeze({
    config: {name: {headingTransform: function() { return 'ID' }}},
    maxLineWidth: 10
  })
  t.equal(columnify([{name: 'ab'}], options), 'ID\nab')
  t.equal(columnify([{name: 'cd'}], options), 'ID\ncd')
  t.end()
})
