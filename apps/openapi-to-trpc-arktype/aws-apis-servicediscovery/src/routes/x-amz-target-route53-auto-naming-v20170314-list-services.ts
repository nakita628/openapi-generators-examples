import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListServicesResponseSchema, ServiceFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314ListServicesRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314ListServices: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(ServiceFiltersSchema).and(
          type('unknown').describe(
            '<p>A complex type that contains specifications for the namespaces that you want to list services for. </p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListServices</code>.</p>',
          ),
        ),
      }),
    )
    .output(ListServicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
