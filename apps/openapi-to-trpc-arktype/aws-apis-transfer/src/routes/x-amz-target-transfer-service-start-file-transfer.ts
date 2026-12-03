import { initTRPC, TRPCError } from '@trpc/server'
import { StartFileTransferRequestSchema, StartFileTransferResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceStartFileTransferRouter = t.router({
  postXAmzTargetTransferServiceStartFileTransfer: t.procedure
    .input(StartFileTransferRequestSchema)
    .output(StartFileTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
