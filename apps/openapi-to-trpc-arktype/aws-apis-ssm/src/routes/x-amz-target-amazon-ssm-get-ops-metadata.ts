import { initTRPC, TRPCError } from '@trpc/server'
import { GetOpsMetadataRequestSchema, GetOpsMetadataResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetOpsMetadataRouter = t.router({
  postXAmzTargetAmazonSSMGetOpsMetadata: t.procedure
    .input(GetOpsMetadataRequestSchema)
    .output(GetOpsMetadataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
