import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userAccountsHandler = new Hono()
  .get(
    '/userAccounts',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userAccounts/:userAccountId',
    sValidator('param', z.object({ userAccountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userAccounts/:userAccountId',
    sValidator('param', z.object({ userAccountId: z.string() })),
    sValidator(
      'query',
      z.object({
        userId: z.string(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userAccounts/:userAccountId',
    sValidator('param', z.object({ userAccountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userAccounts/:userAccountId',
    sValidator('param', z.object({ userAccountId: z.string() })),
    sValidator(
      'query',
      z.object({
        userId: z.string(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
