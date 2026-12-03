import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteFileSystemRequestSchema, DeleteFileSystemResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DeleteFileSystemRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteFileSystem: t.procedure
    .input(DeleteFileSystemRequestSchema)
    .output(DeleteFileSystemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
