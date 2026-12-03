import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeLocationEfsRequestSchema, DescribeLocationEfsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationEfsRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationEfs: t.procedure
    .input(DescribeLocationEfsRequestSchema)
    .output(DescribeLocationEfsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
