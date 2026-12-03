import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateEventSubscriptionMessageSchema,
  CreateEventSubscriptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101CreateEventSubscriptionRouter = t.router({
  postXAmzTargetAmazonDMSv20160101CreateEventSubscription: t.procedure
    .input(CreateEventSubscriptionMessageSchema)
    .output(CreateEventSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
