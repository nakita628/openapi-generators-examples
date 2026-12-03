import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateDropsEntitlementsBodySchema } from '../components'

export const entitlementsHandler = new Hono()
  .get(
    '/entitlements/drops',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'user_id?': 'string',
        'game_id?': 'string',
        'fulfillment_status?': "'CLAIMED' | 'FULFILLED'",
        'after?': 'string',
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/entitlements/drops', sValidator('json', UpdateDropsEntitlementsBodySchema), (c) => { throw new Error('Not implemented') })
