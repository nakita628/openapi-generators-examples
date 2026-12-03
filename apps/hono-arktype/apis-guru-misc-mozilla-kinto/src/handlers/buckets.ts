import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const bucketsHandler = new Hono()
  .get(
    '/buckets',
    sValidator(
      'query',
      type({
        '_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        '_token?': 'string',
        '_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'id?': 'string',
        'last_modified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/monitor/collections/changes/records',
    sValidator(
      'query',
      type({
        '_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        '_token?': 'string',
        '_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'id?': 'string',
        'last_modified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bid/collections/:cid/changeset',
    sValidator('param', type({ bid: 'string', cid: 'string' })),
    sValidator(
      'query',
      type({
        '_since?': type('string').and(/^"([0-9]+?)"$/),
        _expected: 'string',
        '_limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bucket?': 'string',
        'collection?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections',
    sValidator('param', type({ bucket_id: 'string' })),
    sValidator(
      'query',
      type({
        '_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        '_token?': 'string',
        '_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'id?': 'string',
        'last_modified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:collection_id/records',
    sValidator('param', type({ bucket_id: 'string', collection_id: 'string' })),
    sValidator(
      'query',
      type({
        '_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        '_token?': 'string',
        '_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'id?': 'string',
        'last_modified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:collection_id/records/:id',
    sValidator('param', type({ bucket_id: 'string', collection_id: 'string', id: 'string' })),
    sValidator(
      'query',
      type({
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucket_id/collections/:collection_id/records/:id/attachment',
    sValidator('param', type({ bucket_id: 'string', collection_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucket_id/collections/:collection_id/records/:id/attachment',
    sValidator('param', type({ bucket_id: 'string', collection_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:id',
    sValidator('param', type({ bucket_id: 'string', id: 'string' })),
    sValidator(
      'query',
      type({
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/groups',
    sValidator('param', type({ bucket_id: 'string' })),
    sValidator(
      'query',
      type({
        '_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        '_token?': 'string',
        '_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'id?': 'string',
        'last_modified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/groups/:id',
    sValidator('param', type({ bucket_id: 'string', id: 'string' })),
    sValidator(
      'query',
      type({
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
