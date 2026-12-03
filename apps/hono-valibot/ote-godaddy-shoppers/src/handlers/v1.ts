import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SecretSchema, ShopperUpdateSchema, SubaccountCreateSchema } from '../components'

export const v1Handler = new Hono()
  .post('/v1/shoppers/subaccount', sValidator('json', SubaccountCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shoppers/:shopperId',
    sValidator('param', v.object({ shopperId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          includes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('customerId')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/shoppers/:shopperId',
    sValidator('param', v.object({ shopperId: v.string() })),
    sValidator('json', ShopperUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/shoppers/:shopperId',
    sValidator('param', v.object({ shopperId: v.pipe(v.string(), v.maxCodePoints(10)) })),
    sValidator('query', v.object({ auditClientIp: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shoppers/:shopperId/factors/password',
    sValidator('param', v.object({ shopperId: v.string() })),
    sValidator('json', SecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shoppers/:shopperId/status',
    sValidator('param', v.object({ shopperId: v.pipe(v.string(), v.maxCodePoints(10)) })),
    sValidator('query', v.object({ auditClientIp: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
