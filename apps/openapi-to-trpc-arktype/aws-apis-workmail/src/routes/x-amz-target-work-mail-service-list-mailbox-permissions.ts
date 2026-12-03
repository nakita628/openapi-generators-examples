import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListMailboxPermissionsResponseSchema,
  OrganizationIdSchema,
  WorkMailIdentifierSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListMailboxPermissionsRouter = t.router({
  postXAmzTargetWorkMailServiceListMailboxPermissions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        OrganizationId: type(OrganizationIdSchema).and(
          type('unknown').describe(
            'The identifier of the organization under which the user, group, or resource exists.',
          ),
        ),
        EntityId: type(WorkMailIdentifierSchema).and(
          type('unknown').describe(
            'The identifier of the user, group, or resource for which to list mailbox permissions.',
          ),
        ),
      }),
    )
    .output(ListMailboxPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
