import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeGroupMembershipRequestSchema,
  DescribeGroupMembershipResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreDescribeGroupMembershipRouter = t.router({
  postXAmzTargetAWSIdentityStoreDescribeGroupMembership: t.procedure
    .input(DescribeGroupMembershipRequestSchema)
    .output(DescribeGroupMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
