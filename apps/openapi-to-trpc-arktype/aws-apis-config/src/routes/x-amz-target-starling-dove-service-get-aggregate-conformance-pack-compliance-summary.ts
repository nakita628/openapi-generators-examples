import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AggregateConformancePackComplianceSummaryFiltersSchema,
  AggregateConformancePackComplianceSummaryGroupKeySchema,
  ConfigurationAggregatorNameSchema,
  GetAggregateConformancePackComplianceSummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummaryRouter =
  t.router({
    postXAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummary: t.procedure
      .input(
        type({
          'Limit?': 'string',
          'NextToken?': 'string',
          ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
            type('unknown').describe('The name of the configuration aggregator.'),
          ),
          'Filters?': type(AggregateConformancePackComplianceSummaryFiltersSchema).and(
            type('unknown').describe(
              'Filters the results based on the <code>AggregateConformancePackComplianceSummaryFilters</code> object.',
            ),
          ),
          'GroupByKey?': type(AggregateConformancePackComplianceSummaryGroupKeySchema).and(
            type('unknown').describe(
              'Groups the result based on Amazon Web Services account ID or Amazon Web Services Region.',
            ),
          ),
        }),
      )
      .output(GetAggregateConformancePackComplianceSummaryResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
