import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLocationHdfsRequestSchema, CreateLocationHdfsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationHdfsRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationHdfs: t.procedure
    .input(CreateLocationHdfsRequestSchema)
    .output(CreateLocationHdfsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
