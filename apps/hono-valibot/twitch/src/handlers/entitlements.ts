import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateDropsEntitlementsBodySchema } from '../components'

export const entitlementsHandler = new Hono()
  .get(
    '/entitlements/drops',
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          user_id: v.string(),
          game_id: v.string(),
          fulfillment_status: v.picklist(['CLAIMED', 'FULFILLED']),
          after: v.string(),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/entitlements/drops', sValidator('json', UpdateDropsEntitlementsBodySchema), (c) => { throw new Error('Not implemented') })
