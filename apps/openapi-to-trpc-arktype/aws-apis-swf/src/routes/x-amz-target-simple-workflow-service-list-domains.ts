import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DomainInfosSchema, RegistrationStatusSchema, ReverseOrderSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceListDomainsRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceListDomains: t.procedure
    .input(
      type({
        'maximumPageSize?': 'string',
        'nextPageToken?': 'string',
        registrationStatus: type(RegistrationStatusSchema).and(
          type('unknown').describe('Specifies the registration status of the domains to list.'),
        ),
        'reverseOrder?': type(ReverseOrderSchema).and(
          type('unknown').describe(
            'When set to <code>true</code>, returns the results in reverse order. By default, the results are returned in ascending alphabetical order by <code>name</code> of the domains.',
          ),
        ),
      }),
    )
    .output(DomainInfosSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
