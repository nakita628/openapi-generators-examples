import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const almawsHandler = new Hono()
  .get(
    '/almaws/v1/task-lists/printouts',
    sValidator(
      'query',
      type({
        'letter?': 'string',
        'status?': 'string',
        'printer_id?': 'string',
        'printout_id?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/printouts',
    sValidator(
      'query',
      type({
        'letter?': 'string',
        'status?': 'string',
        'printer_id?': 'string',
        'printout_id?': 'string',
        op: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/printouts/:printout_id',
    sValidator('param', type({ printout_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/printouts/:printout_id',
    sValidator('param', type({ printout_id: 'string' })),
    sValidator('query', type({ op: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/requested-resources',
    sValidator(
      'query',
      type({
        library: 'string',
        circ_desk: 'string',
        'location?': 'string',
        'order_by?': 'string',
        'direction?': 'string',
        'pickup_inst?': 'string',
        'reported?': 'string',
        'printed?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/requested-resources',
    sValidator(
      'query',
      type({
        'library?': 'string',
        'circ_desk?': 'string',
        'op?': 'string',
        'location?': 'string',
        'pickup_inst?': 'string',
        'reported?': 'string',
        'printed?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/rs/lending-requests',
    sValidator(
      'query',
      type({
        'library?': 'string',
        'status?': 'string',
        'printed?': 'string',
        'reported?': 'string',
        'partner?': 'string',
        'requested_format?': 'string',
        'supplied_format?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/rs/lending-requests',
    sValidator(
      'query',
      type({
        'library?': 'string',
        'op?': 'string',
        'status?': 'string',
        'printed?': 'string',
        'reported?': 'string',
        'partner?': 'string',
        'requested_format?': 'string',
        'supplied_format?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/almaws/v1/task-lists/test', (c) => { throw new Error('Not implemented') })
  .post('/almaws/v1/task-lists/test', (c) => { throw new Error('Not implemented') })
