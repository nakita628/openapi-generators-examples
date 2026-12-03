import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const stripeRouter = t.router({
  postStripeWebhook: t.procedure
    .input(type('string'))
    .output(type({ message: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
