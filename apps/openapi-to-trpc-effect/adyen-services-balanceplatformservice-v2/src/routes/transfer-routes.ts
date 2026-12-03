import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TransferRouteRequestSchema, TransferRouteResponseSchema } from '../components'

const t = initTRPC.create()

export const transferRoutesRouter = t.router({
  postTransferRoutesCalculate: t.procedure
    .input(Schema.toStandardSchemaV1(TransferRouteRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferRouteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
