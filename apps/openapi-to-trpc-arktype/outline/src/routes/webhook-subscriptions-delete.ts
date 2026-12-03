import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const webhookSubscriptionsDeleteRouter = t.router({
  postWebhookSubscriptionsDelete: t.procedure
    .input(
      type({ id: type('string.uuid').describe('Unique identifier for the webhook subscription.') }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
