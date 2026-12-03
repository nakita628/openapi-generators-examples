import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConfigRuleComplianceSummaryFiltersSchema,
  ConfigRuleComplianceSummaryGroupKeySchema,
  ConfigurationAggregatorNameSchema,
  GetAggregateConfigRuleComplianceSummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummaryRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummary: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
          type('unknown').describe('The name of the configuration aggregator.'),
        ),
        'Filters?': type(ConfigRuleComplianceSummaryFiltersSchema).and(
          type('unknown').describe(
            'Filters the results based on the ConfigRuleComplianceSummaryFilters object.',
          ),
        ),
        'GroupByKey?': type(ConfigRuleComplianceSummaryGroupKeySchema).and(
          type('unknown').describe('Groups the result based on ACCOUNT_ID or AWS_REGION.'),
        ),
      }),
    )
    .output(GetAggregateConfigRuleComplianceSummaryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
