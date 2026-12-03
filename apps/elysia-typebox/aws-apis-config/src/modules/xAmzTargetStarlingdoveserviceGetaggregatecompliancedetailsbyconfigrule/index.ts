import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  AggregateEvaluationResultSchema,
  AggregateEvaluationResultListSchema,
  AwsRegionSchema,
  BaseResourceIdSchema,
  ComplianceTypeSchema,
  ConfigRuleNameSchema,
  ConfigurationAggregatorNameSchema,
  DateSchema,
  EvaluationModeSchema,
  EvaluationResultIdentifierSchema,
  EvaluationResultQualifierSchema,
  GetAggregateComplianceDetailsByConfigRuleRequestSchema,
  GetAggregateComplianceDetailsByConfigRuleResponseSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  LimitSchema,
  NextTokenSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
  ResourceEvaluationIdSchema,
  StringWithCharLimit256Schema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceGetaggregatecompliancedetailsbyconfigruleModel } from './model'

export const xAmzTargetStarlingdoveserviceGetaggregatecompliancedetailsbyconfigrule = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    AggregateEvaluationResult: AggregateEvaluationResultSchema,
    AggregateEvaluationResultList: AggregateEvaluationResultListSchema,
    AwsRegion: AwsRegionSchema,
    BaseResourceId: BaseResourceIdSchema,
    ComplianceType: ComplianceTypeSchema,
    ConfigRuleName: ConfigRuleNameSchema,
    ConfigurationAggregatorName: ConfigurationAggregatorNameSchema,
    Date: DateSchema,
    EvaluationMode: EvaluationModeSchema,
    EvaluationResultIdentifier: EvaluationResultIdentifierSchema,
    EvaluationResultQualifier: EvaluationResultQualifierSchema,
    GetAggregateComplianceDetailsByConfigRuleRequest:
      GetAggregateComplianceDetailsByConfigRuleRequestSchema,
    GetAggregateComplianceDetailsByConfigRuleResponse:
      GetAggregateComplianceDetailsByConfigRuleResponseSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    Limit: LimitSchema,
    NextToken: NextTokenSchema,
    NoSuchConfigurationAggregatorException: NoSuchConfigurationAggregatorExceptionSchema,
    ResourceEvaluationId: ResourceEvaluationIdSchema,
    StringWithCharLimit256: StringWithCharLimit256Schema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.GetAggregateComplianceDetailsByConfigRule',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceGetaggregatecompliancedetailsbyconfigruleModel.GetAggregateComplianceDetailsByConfigRuleQuery,
      headers:
        XAmzTargetStarlingdoveserviceGetaggregatecompliancedetailsbyconfigruleModel.GetAggregateComplianceDetailsByConfigRuleHeaders,
      body: 'GetAggregateComplianceDetailsByConfigRuleRequest',
      response: {
        200: 'GetAggregateComplianceDetailsByConfigRuleResponse',
        480: 'ValidationException',
        481: 'InvalidLimitException',
        482: 'InvalidNextTokenException',
        483: 'NoSuchConfigurationAggregatorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns the evaluation results for the specified Config rule for a specific resource in a rule. The results indicate which Amazon Web Services resources were evaluated by the rule, when each resource was last evaluated, and whether each resource complies with the rule. </p> <note> <p>The results can return an empty result page. But if you have a <code>nextToken</code>, the results are displayed on the next page.</p> </note>',
        operationId: 'GetAggregateComplianceDetailsByConfigRule',
      },
    },
  )
