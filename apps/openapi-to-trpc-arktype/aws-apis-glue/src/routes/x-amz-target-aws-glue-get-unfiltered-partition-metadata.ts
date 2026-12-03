import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetUnfilteredPartitionMetadataRequestSchema,
  GetUnfilteredPartitionMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetUnfilteredPartitionMetadataRouter = t.router({
  postXAmzTargetAWSGlueGetUnfilteredPartitionMetadata: t.procedure
    .input(GetUnfilteredPartitionMetadataRequestSchema)
    .output(GetUnfilteredPartitionMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
