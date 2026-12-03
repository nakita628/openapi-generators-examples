import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeImageReplicationStatusRequestSchema,
  DescribeImageReplicationStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatusRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatus: t.procedure
      .input(DescribeImageReplicationStatusRequestSchema)
      .output(DescribeImageReplicationStatusResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
