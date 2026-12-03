import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  AggregateComplianceByConfigRuleSchema,
  AggregateComplianceByConfigRuleListSchema,
  AwsRegionSchema,
  BooleanSchema,
  ComplianceSchema,
  ComplianceContributorCountSchema,
  ComplianceTypeSchema,
  ConfigRuleComplianceFiltersSchema,
  ConfigRuleNameSchema,
  ConfigurationAggregatorNameSchema,
  DescribeAggregateComplianceByConfigRulesRequestSchema,
  DescribeAggregateComplianceByConfigRulesResponseSchema,
  GroupByAPILimitSchema,
  IntegerSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  NextTokenSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescribeaggregatecompliancebyconfigrulesModel } from './model'

export const xAmzTargetStarlingdoveserviceDescribeaggregatecompliancebyconfigrules = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    AggregateComplianceByConfigRule: AggregateComplianceByConfigRuleSchema,
    AggregateComplianceByConfigRuleList: AggregateComplianceByConfigRuleListSchema,
    AwsRegion: AwsRegionSchema,
    Boolean: BooleanSchema,
    Compliance: ComplianceSchema,
    ComplianceContributorCount: ComplianceContributorCountSchema,
    ComplianceType: ComplianceTypeSchema,
    ConfigRuleComplianceFilters: ConfigRuleComplianceFiltersSchema,
    ConfigRuleName: ConfigRuleNameSchema,
    ConfigurationAggregatorName: ConfigurationAggregatorNameSchema,
    DescribeAggregateComplianceByConfigRulesRequest:
      DescribeAggregateComplianceByConfigRulesRequestSchema,
    DescribeAggregateComplianceByConfigRulesResponse:
      DescribeAggregateComplianceByConfigRulesResponseSchema,
    GroupByAPILimit: GroupByAPILimitSchema,
    Integer: IntegerSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    NextToken: NextTokenSchema,
    NoSuchConfigurationAggregatorException: NoSuchConfigurationAggregatorExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConfigRules',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceDescribeaggregatecompliancebyconfigrulesModel.DescribeAggregateComplianceByConfigRulesQuery,
      headers:
        XAmzTargetStarlingdoveserviceDescribeaggregatecompliancebyconfigrulesModel.DescribeAggregateComplianceByConfigRulesHeaders,
      body: 'DescribeAggregateComplianceByConfigRulesRequest',
      response: {
        200: 'DescribeAggregateComplianceByConfigRulesResponse',
        480: 'ValidationException',
        481: 'InvalidLimitException',
        482: 'InvalidNextTokenException',
        483: 'NoSuchConfigurationAggregatorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a list of compliant and noncompliant rules with the number of resources for compliant and noncompliant rules. Does not display rules that do not have compliance results. </p> <note> <p>The results can return an empty result page, but if you have a <code>nextToken</code>, the results are displayed on the next page.</p> </note>',
        operationId: 'DescribeAggregateComplianceByConfigRules',
      },
    },
  )
