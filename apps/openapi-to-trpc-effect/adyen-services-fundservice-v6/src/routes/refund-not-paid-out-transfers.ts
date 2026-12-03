import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RefundNotPaidOutTransfersRequestSchema,
  RefundNotPaidOutTransfersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const refundNotPaidOutTransfersRouter = t.router({
  postRefundNotPaidOutTransfers: t.procedure
    .input(Schema.toStandardSchemaV1(RefundNotPaidOutTransfersRequestSchema))
    .output(Schema.toStandardSchemaV1(RefundNotPaidOutTransfersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
