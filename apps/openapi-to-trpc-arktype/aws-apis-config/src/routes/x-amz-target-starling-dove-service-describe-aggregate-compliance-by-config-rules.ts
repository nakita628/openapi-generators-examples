import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConfigRuleComplianceFiltersSchema,
  ConfigurationAggregatorNameSchema,
  DescribeAggregateComplianceByConfigRulesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRulesRouter = t.router(
  {
    postXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRules: t.procedure
      .input(
        type({
          'Limit?': 'string',
          'NextToken?': 'string',
          ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
            type('unknown').describe('The name of the configuration aggregator.'),
          ),
          'Filters?': type(ConfigRuleComplianceFiltersSchema).and(
            type('unknown').describe('Filters the results by ConfigRuleComplianceFilters object. '),
          ),
        }),
      )
      .output(DescribeAggregateComplianceByConfigRulesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
