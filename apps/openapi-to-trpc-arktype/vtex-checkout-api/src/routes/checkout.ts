import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const checkoutRouter = t.router({
  getCheckoutChangeToAnonymousUserOrderFormId: t.procedure
    .input(type({ orderFormId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
