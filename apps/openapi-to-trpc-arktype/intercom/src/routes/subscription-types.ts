import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubscriptionTypeListSchema, SubscriptionTypeSchema } from '../components'

const t = initTRPC.create()

export const subscriptionTypesRouter = t.router({
  getSubscriptionTypes: t.procedure.output(SubscriptionTypeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionTypesId: t.procedure
    .input(type({ id: 'string' }))
    .output(SubscriptionTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
