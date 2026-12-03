import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeLocationSmbRequestSchema, DescribeLocationSmbResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationSmbRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationSmb: t.procedure
    .input(DescribeLocationSmbRequestSchema)
    .output(DescribeLocationSmbResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
