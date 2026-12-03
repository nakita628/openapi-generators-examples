import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SecretSchema, ShopperUpdateSchema, SubaccountCreateSchema } from '../components'

export const v1Handler = new Hono()
  .post('/v1/shoppers/subaccount', sValidator('json', SubaccountCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shoppers/:shopperId',
    sValidator('param', z.object({ shopperId: z.string() })),
    sValidator(
      'query',
      z.object({
        includes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('customerId')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/shoppers/:shopperId',
    sValidator('param', z.object({ shopperId: z.string() })),
    sValidator('json', ShopperUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/shoppers/:shopperId',
    sValidator('param', z.object({ shopperId: z.string().max(10) })),
    sValidator('query', z.object({ auditClientIp: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shoppers/:shopperId/factors/password',
    sValidator('param', z.object({ shopperId: z.string() })),
    sValidator('json', SecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shoppers/:shopperId/status',
    sValidator('param', z.object({ shopperId: z.string().max(10) })),
    sValidator('query', z.object({ auditClientIp: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
