import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListAliasesResponseSchema,
  OrganizationIdSchema,
  WorkMailIdentifierSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListAliasesRouter = t.router({
  postXAmzTargetWorkMailServiceListAliases: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        OrganizationId: type(OrganizationIdSchema).and(
          type('unknown').describe(
            'The identifier for the organization under which the entity exists.',
          ),
        ),
        EntityId: type(WorkMailIdentifierSchema).and(
          type('unknown').describe('The identifier for the entity for which to list the aliases.'),
        ),
      }),
    )
    .output(ListAliasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
