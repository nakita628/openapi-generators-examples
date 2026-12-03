import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConfigurationAggregatorNameSchema,
  ListAggregateDiscoveredResourcesResponseSchema,
  ResourceFiltersSchema,
  ResourceTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceListAggregateDiscoveredResourcesRouter = t.router({
  postXAmzTargetStarlingDoveServiceListAggregateDiscoveredResources: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
          type('unknown').describe('The name of the configuration aggregator. '),
        ),
        ResourceType: type(ResourceTypeSchema).and(
          type('unknown').describe(
            'The type of resources that you want Config to list in the response.',
          ),
        ),
        'Filters?': type(ResourceFiltersSchema).and(
          type('unknown').describe(
            'Filters the results based on the <code>ResourceFilters</code> object.',
          ),
        ),
      }),
    )
    .output(ListAggregateDiscoveredResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
