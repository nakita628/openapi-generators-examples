import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const developerAccountsRouter = t.router({
  getDeveloperAccounts: t.procedure
    .input(
      type({
        'query?': 'string',
        'sort?': 'string',
        'pageNumber?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeveloperAccountsDeveloperAccountId: t.procedure
    .input(type({ developerAccountId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeveloperAccountsDeveloperAccountId: t.procedure
    .input(
      type({
        developerAccountId: 'string',
        developerId: 'string',
        'email?': 'string',
        'name?': 'string',
        'customData?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeveloperAccountsDeveloperAccountId: t.procedure
    .input(type({ developerAccountId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeveloperAccountsDeveloperAccountId: t.procedure
    .input(
      type({
        developerAccountId: 'string',
        developerId: 'string',
        'email?': 'string',
        'name?': 'string',
        'customData?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
