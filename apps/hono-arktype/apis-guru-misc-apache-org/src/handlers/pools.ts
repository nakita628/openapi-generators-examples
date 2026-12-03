import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PoolSchema } from '../components'

export const poolsHandler = new Hono()
  .get(
    '/pools',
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
  .post('/pools', sValidator('json', PoolSchema), (c) => { throw new Error('Not implemented') })
  .get('/pools/:pool_name', sValidator('param', type({ pool_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/pools/:pool_name', sValidator('param', type({ pool_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/pools/:pool_name',
    sValidator('param', type({ pool_name: 'string' })),
    sValidator(
      'query',
      type({
        'update_mask?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', PoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
