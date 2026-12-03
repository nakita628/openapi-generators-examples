import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  AggregateComplianceCountSchema,
  AggregateComplianceCountListSchema,
  AwsRegionSchema,
  BooleanSchema,
  ComplianceContributorCountSchema,
  ComplianceSummarySchema,
  ConfigRuleComplianceSummaryFiltersSchema,
  ConfigRuleComplianceSummaryGroupKeySchema,
  ConfigurationAggregatorNameSchema,
  DateSchema,
  GetAggregateConfigRuleComplianceSummaryRequestSchema,
  GetAggregateConfigRuleComplianceSummaryResponseSchema,
  GroupByAPILimitSchema,
  IntegerSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  NextTokenSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
  StringWithCharLimit256Schema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceGetaggregateconfigrulecompliancesummaryModel } from './model'

export const xAmzTargetStarlingdoveserviceGetaggregateconfigrulecompliancesummary = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    AggregateComplianceCount: AggregateComplianceCountSchema,
    AggregateComplianceCountList: AggregateComplianceCountListSchema,
    AwsRegion: AwsRegionSchema,
    Boolean: BooleanSchema,
    ComplianceContributorCount: ComplianceContributorCountSchema,
    ComplianceSummary: ComplianceSummarySchema,
    ConfigRuleComplianceSummaryFilters: ConfigRuleComplianceSummaryFiltersSchema,
    ConfigRuleComplianceSummaryGroupKey: ConfigRuleComplianceSummaryGroupKeySchema,
    ConfigurationAggregatorName: ConfigurationAggregatorNameSchema,
    Date: DateSchema,
    GetAggregateConfigRuleComplianceSummaryRequest:
      GetAggregateConfigRuleComplianceSummaryRequestSchema,
    GetAggregateConfigRuleComplianceSummaryResponse:
      GetAggregateConfigRuleComplianceSummaryResponseSchema,
    GroupByAPILimit: GroupByAPILimitSchema,
    Integer: IntegerSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    NextToken: NextTokenSchema,
    NoSuchConfigurationAggregatorException: NoSuchConfigurationAggregatorExceptionSchema,
    StringWithCharLimit256: StringWithCharLimit256Schema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.GetAggregateConfigRuleComplianceSummary',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceGetaggregateconfigrulecompliancesummaryModel.GetAggregateConfigRuleComplianceSummaryQuery,
      headers:
        XAmzTargetStarlingdoveserviceGetaggregateconfigrulecompliancesummaryModel.GetAggregateConfigRuleComplianceSummaryHeaders,
      body: 'GetAggregateConfigRuleComplianceSummaryRequest',
      response: {
        200: 'GetAggregateConfigRuleComplianceSummaryResponse',
        480: 'ValidationException',
        481: 'InvalidLimitException',
        482: 'InvalidNextTokenException',
        483: 'NoSuchConfigurationAggregatorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns the number of compliant and noncompliant rules for one or more accounts and regions in an aggregator.</p> <note> <p>The results can return an empty result page, but if you have a nextToken, the results are displayed on the next page.</p> </note>',
        operationId: 'GetAggregateConfigRuleComplianceSummary',
      },
    },
  )
