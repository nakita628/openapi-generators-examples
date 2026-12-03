import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ConfigRuleEvaluationStatusSchema,
  ConfigRuleEvaluationStatusListSchema,
  ConfigRuleNameSchema,
  ConfigRuleNamesSchema,
  DateSchema,
  DescribeConfigRuleEvaluationStatusRequestSchema,
  DescribeConfigRuleEvaluationStatusResponseSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterValueExceptionSchema,
  NoSuchConfigRuleExceptionSchema,
  RuleLimitSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescribeconfigruleevaluationstatusModel } from './model'

export const xAmzTargetStarlingdoveserviceDescribeconfigruleevaluationstatus = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ConfigRuleEvaluationStatus: ConfigRuleEvaluationStatusSchema,
    ConfigRuleEvaluationStatusList: ConfigRuleEvaluationStatusListSchema,
    ConfigRuleName: ConfigRuleNameSchema,
    ConfigRuleNames: ConfigRuleNamesSchema,
    Date: DateSchema,
    DescribeConfigRuleEvaluationStatusRequest: DescribeConfigRuleEvaluationStatusRequestSchema,
    DescribeConfigRuleEvaluationStatusResponse: DescribeConfigRuleEvaluationStatusResponseSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    NoSuchConfigRuleException: NoSuchConfigRuleExceptionSchema,
    RuleLimit: RuleLimitSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigRuleEvaluationStatus',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceDescribeconfigruleevaluationstatusModel.DescribeConfigRuleEvaluationStatusQuery,
      headers:
        XAmzTargetStarlingdoveserviceDescribeconfigruleevaluationstatusModel.DescribeConfigRuleEvaluationStatusHeaders,
      body: 'DescribeConfigRuleEvaluationStatusRequest',
      response: {
        200: 'DescribeConfigRuleEvaluationStatusResponse',
        480: 'NoSuchConfigRuleException',
        481: 'InvalidParameterValueException',
        482: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description:
          'Returns status information for each of your Config managed rules. The status includes information such as the last time Config invoked the rule, the last time Config failed to invoke the rule, and the related error for the last failure.',
        operationId: 'DescribeConfigRuleEvaluationStatus',
      },
    },
  )
