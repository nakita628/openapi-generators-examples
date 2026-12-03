import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IdentityStoreIdSchema,
  ListGroupMembershipsResponseSchema,
  ResourceIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreListGroupMembershipsRouter = t.router({
  postXAmzTargetAWSIdentityStoreListGroupMemberships: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        IdentityStoreId: type(IdentityStoreIdSchema).and(
          type('unknown').describe('The globally unique identifier for the identity store.'),
        ),
        GroupId: type(ResourceIdSchema).and(
          type('unknown').describe('The identifier for a group in the identity store.'),
        ),
      }),
    )
    .output(ListGroupMembershipsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
