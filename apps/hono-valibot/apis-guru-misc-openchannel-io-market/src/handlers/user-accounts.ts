import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const userAccountsHandler = new Hono()
  .get(
    '/userAccounts',
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userAccounts/:userAccountId',
    sValidator('param', v.object({ userAccountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userAccounts/:userAccountId',
    sValidator('param', v.object({ userAccountId: v.string() })),
    sValidator(
      'query',
      v.object({
        userId: v.string(),
        email: v.optional(v.string()),
        name: v.optional(v.string()),
        customData: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userAccounts/:userAccountId',
    sValidator('param', v.object({ userAccountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userAccounts/:userAccountId',
    sValidator('param', v.object({ userAccountId: v.string() })),
    sValidator(
      'query',
      v.object({
        userId: v.string(),
        email: v.optional(v.string()),
        name: v.optional(v.string()),
        customData: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
