import { initTRPC, TRPCError } from '@trpc/server'
import { ImportHostKeyRequestSchema, ImportHostKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceImportHostKeyRouter = t.router({
  postXAmzTargetTransferServiceImportHostKey: t.procedure
    .input(ImportHostKeyRequestSchema)
    .output(ImportHostKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
