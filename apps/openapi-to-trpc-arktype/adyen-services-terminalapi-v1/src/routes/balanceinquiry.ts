import { initTRPC, TRPCError } from '@trpc/server'
import { BalanceInquiryRequestSchema, BalanceInquiryResponseSchema } from '../components'

const t = initTRPC.create()

export const balanceinquiryRouter = t.router({
  postBalanceinquiry: t.procedure
    .input(BalanceInquiryRequestSchema)
    .output(BalanceInquiryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
