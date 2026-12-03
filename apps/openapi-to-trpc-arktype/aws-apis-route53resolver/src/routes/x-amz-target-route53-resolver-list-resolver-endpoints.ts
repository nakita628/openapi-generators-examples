import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FiltersSchema, ListResolverEndpointsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListResolverEndpointsRouter = t.router({
  postXAmzTargetRoute53ResolverListResolverEndpoints: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(FiltersSchema).and(
          type('unknown').describe(
            '<p>An optional specification to return a subset of Resolver endpoints, such as all inbound Resolver endpoints.</p> <note> <p>If you submit a second or subsequent <code>ListResolverEndpoints</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
          ),
        ),
      }),
    )
    .output(ListResolverEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
