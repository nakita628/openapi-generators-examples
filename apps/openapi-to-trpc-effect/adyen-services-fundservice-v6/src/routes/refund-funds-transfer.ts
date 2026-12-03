import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RefundFundsTransferRequestSchema, RefundFundsTransferResponseSchema } from '../components'

const t = initTRPC.create()

export const refundFundsTransferRouter = t.router({
  postRefundFundsTransfer: t.procedure
    .input(Schema.toStandardSchemaV1(RefundFundsTransferRequestSchema))
    .output(Schema.toStandardSchemaV1(RefundFundsTransferResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
