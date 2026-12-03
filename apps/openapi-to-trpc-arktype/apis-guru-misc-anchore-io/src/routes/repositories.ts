import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubscriptionListSchema } from '../components'

const t = initTRPC.create()

export const repositoriesRouter = t.router({
  postRepositories: t.procedure
    .input(type({ repository: 'string', 'autosubscribe?': 'boolean', 'dryrun?': 'boolean' }))
    .output(SubscriptionListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
