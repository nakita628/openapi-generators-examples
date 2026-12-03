import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountIdSchema,
  AwsRegionSchema,
  ComplianceTypeSchema,
  ConfigRuleNameSchema,
  ConfigurationAggregatorNameSchema,
  GetAggregateComplianceDetailsByConfigRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRuleRouter =
  t.router({
    postXAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRule: t.procedure
      .input(
        type({
          'Limit?': 'string',
          'NextToken?': 'string',
          ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
            type('unknown').describe('The name of the configuration aggregator.'),
          ),
          ConfigRuleName: type(ConfigRuleNameSchema).and(
            type('unknown').describe(
              'The name of the Config rule for which you want compliance information.',
            ),
          ),
          AccountId: type(AccountIdSchema).and(
            type('unknown').describe('The 12-digit account ID of the source account.'),
          ),
          AwsRegion: type(AwsRegionSchema).and(
            type('unknown').describe('The source region from where the data is aggregated.'),
          ),
          'ComplianceType?': type(ComplianceTypeSchema).and(
            type('unknown').describe(
              '<p>The resource compliance status.</p> <note> <p>For the <code>GetAggregateComplianceDetailsByConfigRuleRequest</code> data type, Config supports only the <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. Config does not support the <code>NOT_APPLICABLE</code> and <code>INSUFFICIENT_DATA</code> values.</p> </note>',
            ),
          ),
        }),
      )
      .output(GetAggregateComplianceDetailsByConfigRuleResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
