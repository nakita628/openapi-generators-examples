import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const contributorRouter = t.router({
  getContributor: t.procedure
    .input(
      type({
        'updatedAfter?': type('string').and(/date-time/),
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'aliases?': 'boolean',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContributorContributorId: t.procedure
    .input(type({ contributorId: 'string', 'aliases?': 'boolean' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
