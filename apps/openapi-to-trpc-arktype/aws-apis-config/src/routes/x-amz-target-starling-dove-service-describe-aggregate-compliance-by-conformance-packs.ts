import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AggregateConformancePackComplianceFiltersSchema,
  ConfigurationAggregatorNameSchema,
  DescribeAggregateComplianceByConformancePacksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacksRouter =
  t.router({
    postXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacks: t.procedure
      .input(
        type({
          'Limit?': 'string',
          'NextToken?': 'string',
          ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
            type('unknown').describe('The name of the configuration aggregator.'),
          ),
          'Filters?': type(AggregateConformancePackComplianceFiltersSchema).and(
            type('unknown').describe(
              'Filters the result by <code>AggregateConformancePackComplianceFilters</code> object.',
            ),
          ),
        }),
      )
      .output(DescribeAggregateComplianceByConformancePacksResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
