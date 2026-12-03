import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConfigurationAggregatorNameSchema,
  GetAggregateDiscoveredResourceCountsResponseSchema,
  ResourceCountFiltersSchema,
  ResourceCountGroupKeySchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCountsRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCounts: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
          type('unknown').describe('The name of the configuration aggregator.'),
        ),
        'Filters?': type(ResourceCountFiltersSchema).and(
          type('unknown').describe(
            'Filters the results based on the <code>ResourceCountFilters</code> object.',
          ),
        ),
        'GroupByKey?': type(ResourceCountGroupKeySchema).and(
          type('unknown').describe('The key to group the resource counts.'),
        ),
      }),
    )
    .output(GetAggregateDiscoveredResourceCountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
