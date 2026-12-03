import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FiltersSchema, ListResolverDnssecConfigsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListResolverDnssecConfigsRouter = t.router({
  postXAmzTargetRoute53ResolverListResolverDnssecConfigs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(FiltersSchema).and(
          type('unknown').describe('An optional specification to return a subset of objects.'),
        ),
      }),
    )
    .output(ListResolverDnssecConfigsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
