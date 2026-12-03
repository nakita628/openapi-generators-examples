import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListMailDomainsResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListMailDomainsRouter = t.router({
  postXAmzTargetWorkMailServiceListMailDomains: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        OrganizationId: type(OrganizationIdSchema).and(
          type('unknown').describe('The WorkMail organization for which to list domains.'),
        ),
      }),
    )
    .output(ListMailDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
