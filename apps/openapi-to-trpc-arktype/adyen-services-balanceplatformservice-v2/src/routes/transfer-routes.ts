import { initTRPC, TRPCError } from '@trpc/server'
import { TransferRouteRequestSchema, TransferRouteResponseSchema } from '../components'

const t = initTRPC.create()

export const transferRoutesRouter = t.router({
  postTransferRoutesCalculate: t.procedure
    .input(TransferRouteRequestSchema)
    .output(TransferRouteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
