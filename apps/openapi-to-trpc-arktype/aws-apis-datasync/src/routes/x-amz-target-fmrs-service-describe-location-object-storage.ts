import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeLocationObjectStorageRequestSchema,
  DescribeLocationObjectStorageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationObjectStorageRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationObjectStorage: t.procedure
    .input(DescribeLocationObjectStorageRequestSchema)
    .output(DescribeLocationObjectStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
