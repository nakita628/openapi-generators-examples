import { initTRPC, TRPCError } from '@trpc/server'
import {
  RefundNotPaidOutTransfersRequestSchema,
  RefundNotPaidOutTransfersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const refundNotPaidOutTransfersRouter = t.router({
  postRefundNotPaidOutTransfers: t.procedure
    .input(RefundNotPaidOutTransfersRequestSchema)
    .output(RefundNotPaidOutTransfersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
