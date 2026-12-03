import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BalanceTransferRequestSchema, BalanceTransferResponseSchema } from '../components'

const t = initTRPC.create()

export const balanceTransfersRouter = t.router({
  postBalanceTransfers: t.procedure
    .input(Schema.toStandardSchemaV1(BalanceTransferRequestSchema))
    .output(Schema.toStandardSchemaV1(BalanceTransferResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
