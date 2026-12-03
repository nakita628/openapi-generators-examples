import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListNamespacesResponseSchema, NamespaceFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314ListNamespacesRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314ListNamespaces: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(NamespaceFiltersSchema).and(
          type('unknown').describe(
            '<p>A complex type that contains specifications for the namespaces that you want to list.</p> <p>If you specify more than one filter, a namespace must match all filters to be returned by <code>ListNamespaces</code>.</p>',
          ),
        ),
      }),
    )
    .output(ListNamespacesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
