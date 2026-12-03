import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeProtectionRequestSchema, DescribeProtectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DescribeProtectionRouter = t.router({
  postXAmzTargetAWSShield20160616DescribeProtection: t.procedure
    .input(DescribeProtectionRequestSchema)
    .output(DescribeProtectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
