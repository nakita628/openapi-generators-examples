import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConnectionSchema } from '../components'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order_by?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/connections', sValidator('json', ConnectionSchema), (c) => { throw new Error('Not implemented') })
  .post('/connections/test', sValidator('json', ConnectionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/connections/:connection_id',
    sValidator('param', type({ connection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connections/:connection_id',
    sValidator('param', type({ connection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connections/:connection_id',
    sValidator('param', type({ connection_id: 'string' })),
    sValidator(
      'query',
      type({
        'update_mask?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
