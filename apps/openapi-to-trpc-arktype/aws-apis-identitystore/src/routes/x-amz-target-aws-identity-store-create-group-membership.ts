import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateGroupMembershipRequestSchema,
  CreateGroupMembershipResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreCreateGroupMembershipRouter = t.router({
  postXAmzTargetAWSIdentityStoreCreateGroupMembership: t.procedure
    .input(CreateGroupMembershipRequestSchema)
    .output(CreateGroupMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
