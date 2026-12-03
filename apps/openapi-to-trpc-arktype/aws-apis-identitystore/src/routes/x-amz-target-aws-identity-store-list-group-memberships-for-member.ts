import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IdentityStoreIdSchema,
  ListGroupMembershipsForMemberResponseSchema,
  MemberIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreListGroupMembershipsForMemberRouter = t.router({
  postXAmzTargetAWSIdentityStoreListGroupMembershipsForMember: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        IdentityStoreId: type(IdentityStoreIdSchema).and(
          type('unknown').describe('The globally unique identifier for the identity store.'),
        ),
        MemberId: type(MemberIdSchema).and(
          type('unknown').describe(
            'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
          ),
        ),
      }),
    )
    .output(ListGroupMembershipsForMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
