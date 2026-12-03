import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BoardingTokenRequestSchema } from '../components'

export const merchantsHandler = new Hono()
  .post(
    '/merchants/:merchantId/generatePaymentsAppBoardingToken',
    sValidator('param', z.object({ merchantId: z.string().min(1) })),
    sValidator('json', BoardingTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentsApps',
    sValidator('param', z.object({ merchantId: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        statuses: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(100),
          )
          .default(10)
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/paymentsApps/:installationId/revoke',
    sValidator(
      'param',
      z.object({ merchantId: z.string().min(1), installationId: z.string().min(1) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/stores/:storeId/generatePaymentsAppBoardingToken',
    sValidator('param', z.object({ merchantId: z.string().min(1), storeId: z.string().min(1) })),
    sValidator('json', BoardingTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:storeId/paymentsApps',
    sValidator('param', z.object({ merchantId: z.string().min(1), storeId: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        statuses: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(100),
          )
          .default(10)
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
