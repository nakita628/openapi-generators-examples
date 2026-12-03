import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ComplianceSchema,
  ComplianceByConfigRuleSchema,
  ComplianceByConfigRulesSchema,
  ComplianceContributorCountSchema,
  ComplianceTypeSchema,
  ComplianceTypesSchema,
  ConfigRuleNameSchema,
  ConfigRuleNamesSchema,
  DescribeComplianceByConfigRuleRequestSchema,
  DescribeComplianceByConfigRuleResponseSchema,
  IntegerSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterValueExceptionSchema,
  NoSuchConfigRuleExceptionSchema,
  StringSchema,
  StringWithCharLimit64Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescribecompliancebyconfigruleModel } from './model'

export const xAmzTargetStarlingdoveserviceDescribecompliancebyconfigrule = new Elysia()
  .model({
    Boolean: BooleanSchema,
    Compliance: ComplianceSchema,
    ComplianceByConfigRule: ComplianceByConfigRuleSchema,
    ComplianceByConfigRules: ComplianceByConfigRulesSchema,
    ComplianceContributorCount: ComplianceContributorCountSchema,
    ComplianceType: ComplianceTypeSchema,
    ComplianceTypes: ComplianceTypesSchema,
    ConfigRuleName: ConfigRuleNameSchema,
    ConfigRuleNames: ConfigRuleNamesSchema,
    DescribeComplianceByConfigRuleRequest: DescribeComplianceByConfigRuleRequestSchema,
    DescribeComplianceByConfigRuleResponse: DescribeComplianceByConfigRuleResponseSchema,
    Integer: IntegerSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    NoSuchConfigRuleException: NoSuchConfigRuleExceptionSchema,
    String: StringSchema,
    StringWithCharLimit64: StringWithCharLimit64Schema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribeComplianceByConfigRule',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceDescribecompliancebyconfigruleModel.DescribeComplianceByConfigRuleQuery,
      headers:
        XAmzTargetStarlingdoveserviceDescribecompliancebyconfigruleModel.DescribeComplianceByConfigRuleHeaders,
      body: 'DescribeComplianceByConfigRuleRequest',
      response: {
        200: 'DescribeComplianceByConfigRuleResponse',
        480: 'InvalidParameterValueException',
        481: 'NoSuchConfigRuleException',
        482: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description:
          "<p>Indicates whether the specified Config rules are compliant. If a rule is noncompliant, this action returns the number of Amazon Web Services resources that do not comply with the rule.</p> <p>A rule is compliant if all of the evaluated resources comply with it. It is noncompliant if any of these resources do not comply.</p> <p>If Config has no current evaluation results for the rule, it returns <code>INSUFFICIENT_DATA</code>. This result might indicate one of the following conditions:</p> <ul> <li> <p>Config has never invoked an evaluation for the rule. To check whether it has, use the <code>DescribeConfigRuleEvaluationStatus</code> action to get the <code>LastSuccessfulInvocationTime</code> and <code>LastFailedInvocationTime</code>.</p> </li> <li> <p>The rule's Lambda function is failing to send evaluation results to Config. Verify that the role you assigned to your configuration recorder includes the <code>config:PutEvaluations</code> permission. If the rule is a custom rule, verify that the Lambda execution role includes the <code>config:PutEvaluations</code> permission.</p> </li> <li> <p>The rule's Lambda function has returned <code>NOT_APPLICABLE</code> for all evaluation results. This can occur if the resources were deleted or removed from the rule's scope.</p> </li> </ul>",
        operationId: 'DescribeComplianceByConfigRule',
      },
    },
  )
