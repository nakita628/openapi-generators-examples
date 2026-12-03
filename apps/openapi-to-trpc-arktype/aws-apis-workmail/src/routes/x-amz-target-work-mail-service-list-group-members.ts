import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListGroupMembersResponseSchema,
  OrganizationIdSchema,
  WorkMailIdentifierSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListGroupMembersRouter = t.router({
  postXAmzTargetWorkMailServiceListGroupMembers: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        OrganizationId: type(OrganizationIdSchema).and(
          type('unknown').describe(
            'The identifier for the organization under which the group exists.',
          ),
        ),
        GroupId: type(WorkMailIdentifierSchema).and(
          type('unknown').describe(
            'The identifier for the group to which the members (users or groups) are associated.',
          ),
        ),
      }),
    )
    .output(ListGroupMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
