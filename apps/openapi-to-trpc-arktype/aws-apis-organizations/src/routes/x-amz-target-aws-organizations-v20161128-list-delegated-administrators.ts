import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListDelegatedAdministratorsResponseSchema, ServicePrincipalSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListDelegatedAdministratorsRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListDelegatedAdministrators: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ServicePrincipal?': type(ServicePrincipalSchema).and(
          type('unknown').describe(
            "<p>Specifies a service principal name. If specified, then the operation lists the delegated administrators only for the specified service.</p> <p>If you don't specify a service principal, the operation lists all delegated administrators for all services in your organization.</p>",
          ),
        ),
      }),
    )
    .output(ListDelegatedAdministratorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
