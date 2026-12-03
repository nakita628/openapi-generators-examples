import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeLocationFsxLustreRequestSchema,
  DescribeLocationFsxLustreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationFsxLustreRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationFsxLustre: t.procedure
    .input(DescribeLocationFsxLustreRequestSchema)
    .output(DescribeLocationFsxLustreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
