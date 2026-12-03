import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DescribeResourcePolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DescribeResourcePolicy: t.procedure
    .output(DescribeResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
