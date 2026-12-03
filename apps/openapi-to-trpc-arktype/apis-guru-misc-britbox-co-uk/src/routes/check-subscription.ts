import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubscriptionDetailsSchema } from '../components'

const t = initTRPC.create()

export const checkSubscriptionRouter = t.router({
  getCheckSubscriptionId: t.procedure
    .input(type({ id: 'string' }))
    .output(SubscriptionDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
