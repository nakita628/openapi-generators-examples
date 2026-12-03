import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateAccountRequestSchema,
  EvaluateAddressRequestSchema,
  UpdateAccountRequestSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator(
      'query',
      z.object({
        accountId: z.string().exactOptional(),
        container: z.string().exactOptional(),
        include: z.string().exactOptional(),
        providerAccountId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounts', sValidator('json', CreateAccountRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/accounts/evaluateAddress', sValidator('json', EvaluateAddressRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/historicalBalances',
    sValidator(
      'query',
      z.object({
        accountId: z.string().exactOptional(),
        fromDate: z.string().exactOptional(),
        includeCF: z.stringbool().exactOptional(),
        interval: z.string().exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        toDate: z.string().exactOptional(),
        top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId',
    sValidator('param', z.object({ accountId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId',
    sValidator('param', z.object({ accountId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UpdateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId',
    sValidator('param', z.object({ accountId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
