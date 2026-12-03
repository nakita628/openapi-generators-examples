import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TransferFundsRequestSchema, TransferFundsResponseSchema } from '../components'

const t = initTRPC.create()

export const transferFundsRouter = t.router({
  postTransferFunds: t.procedure
    .input(Schema.toStandardSchemaV1(TransferFundsRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferFundsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
