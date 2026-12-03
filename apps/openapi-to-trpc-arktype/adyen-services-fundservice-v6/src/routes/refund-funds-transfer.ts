import { initTRPC, TRPCError } from '@trpc/server'
import { RefundFundsTransferRequestSchema, RefundFundsTransferResponseSchema } from '../components'

const t = initTRPC.create()

export const refundFundsTransferRouter = t.router({
  postRefundFundsTransfer: t.procedure
    .input(RefundFundsTransferRequestSchema)
    .output(RefundFundsTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
