import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const recordsHandler = new Hono()
  .get(
    '/records',
    sValidator(
      'query',
      type({
        model: 'string',
        'cursor?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': "'added' | 'updated' | 'deleted'",
        'modified_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'delta?': 'string',
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 100')),
        ),
        'variant?': 'string',
      }),
    ),
    sValidator('header', type({ 'connection-id': 'string', 'provider-config-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/records/prune',
    sValidator('header', type({ 'connection-id': 'string', 'provider-config-key': 'string' })),
    sValidator(
      'json',
      type({
        model: type('string').describe('The data model to prune records from'),
        'variant?': type('string').describe('The variant of the model'),
        until_cursor: type('string').describe(
          'Prune all records up to and including this cursor. Use the cursor value from _nango_metadata.cursor of the record you want to prune up to.',
        ),
        'limit?': type('number.integer >= 1 & number.integer <= 10000').describe(
          'The maximum number of records to prune in this request. Defaults to 1000.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
