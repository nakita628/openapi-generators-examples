import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeUserProfileRequestSchema, DescribeUserProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419DescribeUserProfileRouter = t.router({
  postXAmzTargetCodeStar20170419DescribeUserProfile: t.procedure
    .input(DescribeUserProfileRequestSchema)
    .output(DescribeUserProfileResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
