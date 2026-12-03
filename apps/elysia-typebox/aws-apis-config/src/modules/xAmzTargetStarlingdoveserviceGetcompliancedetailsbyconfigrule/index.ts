import { Elysia } from 'elysia'
import {
  BaseResourceIdSchema,
  ComplianceTypeSchema,
  ComplianceTypesSchema,
  ConfigRuleNameSchema,
  DateSchema,
  EvaluationModeSchema,
  EvaluationResultSchema,
  EvaluationResultIdentifierSchema,
  EvaluationResultQualifierSchema,
  EvaluationResultsSchema,
  GetComplianceDetailsByConfigRuleRequestSchema,
  GetComplianceDetailsByConfigRuleResponseSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterValueExceptionSchema,
  LimitSchema,
  NextTokenSchema,
  NoSuchConfigRuleExceptionSchema,
  ResourceEvaluationIdSchema,
  StringSchema,
  StringWithCharLimit256Schema,
  StringWithCharLimit64Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceGetcompliancedetailsbyconfigruleModel } from './model'

export const xAmzTargetStarlingdoveserviceGetcompliancedetailsbyconfigrule = new Elysia()
  .model({
    BaseResourceId: BaseResourceIdSchema,
    ComplianceType: ComplianceTypeSchema,
    ComplianceTypes: ComplianceTypesSchema,
    ConfigRuleName: ConfigRuleNameSchema,
    Date: DateSchema,
    EvaluationMode: EvaluationModeSchema,
    EvaluationResult: EvaluationResultSchema,
    EvaluationResultIdentifier: EvaluationResultIdentifierSchema,
    EvaluationResultQualifier: EvaluationResultQualifierSchema,
    EvaluationResults: EvaluationResultsSchema,
    GetComplianceDetailsByConfigRuleRequest: GetComplianceDetailsByConfigRuleRequestSchema,
    GetComplianceDetailsByConfigRuleResponse: GetComplianceDetailsByConfigRuleResponseSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    Limit: LimitSchema,
    NextToken: NextTokenSchema,
    NoSuchConfigRuleException: NoSuchConfigRuleExceptionSchema,
    ResourceEvaluationId: ResourceEvaluationIdSchema,
    String: StringSchema,
    StringWithCharLimit256: StringWithCharLimit256Schema,
    StringWithCharLimit64: StringWithCharLimit64Schema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByConfigRule',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceGetcompliancedetailsbyconfigruleModel.GetComplianceDetailsByConfigRuleQuery,
      headers:
        XAmzTargetStarlingdoveserviceGetcompliancedetailsbyconfigruleModel.GetComplianceDetailsByConfigRuleHeaders,
      body: 'GetComplianceDetailsByConfigRuleRequest',
      response: {
        200: 'GetComplianceDetailsByConfigRuleResponse',
        480: 'InvalidParameterValueException',
        481: 'InvalidNextTokenException',
        482: 'NoSuchConfigRuleException',
      },
      detail: {
        tags: [],
        description:
          'Returns the evaluation results for the specified Config rule. The results indicate which Amazon Web Services resources were evaluated by the rule, when each resource was last evaluated, and whether each resource complies with the rule.',
        operationId: 'GetComplianceDetailsByConfigRule',
      },
    },
  )
