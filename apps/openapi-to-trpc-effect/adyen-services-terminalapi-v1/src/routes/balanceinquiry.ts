import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BalanceInquiryRequestSchema, BalanceInquiryResponseSchema } from '../components'

const t = initTRPC.create()

export const balanceinquiryRouter = t.router({
  postBalanceinquiry: t.procedure
    .input(Schema.toStandardSchemaV1(BalanceInquiryRequestSchema))
    .output(Schema.toStandardSchemaV1(BalanceInquiryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
