import { Elysia } from 'elysia'
import {
  ConfigRuleNameSchema,
  InvalidParameterValueExceptionSchema,
  LimitExceededExceptionSchema,
  NoSuchConfigRuleExceptionSchema,
  ReevaluateConfigRuleNamesSchema,
  ResourceInUseExceptionSchema,
  StartConfigRulesEvaluationRequestSchema,
  StartConfigRulesEvaluationResponseSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceStartconfigrulesevaluationModel } from './model'

export const xAmzTargetStarlingdoveserviceStartconfigrulesevaluation = new Elysia()
  .model({
    ConfigRuleName: ConfigRuleNameSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NoSuchConfigRuleException: NoSuchConfigRuleExceptionSchema,
    ReevaluateConfigRuleNames: ReevaluateConfigRuleNamesSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    StartConfigRulesEvaluationRequest: StartConfigRulesEvaluationRequestSchema,
    StartConfigRulesEvaluationResponse: StartConfigRulesEvaluationResponseSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.StartConfigRulesEvaluation',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceStartconfigrulesevaluationModel.StartConfigRulesEvaluationHeaders,
      body: 'StartConfigRulesEvaluationRequest',
      response: {
        200: 'StartConfigRulesEvaluationResponse',
        480: 'NoSuchConfigRuleException',
        481: 'LimitExceededException',
        482: 'ResourceInUseException',
        483: 'InvalidParameterValueException',
      },
      detail: {
        tags: [],
        description:
          "<p>Runs an on-demand evaluation for the specified Config rules against the last known configuration state of the resources. Use <code>StartConfigRulesEvaluation</code> when you want to test that a rule you updated is working as expected. <code>StartConfigRulesEvaluation</code> does not re-record the latest configuration state for your resources. It re-runs an evaluation against the last known state of your resources. </p> <p>You can specify up to 25 Config rules per request. </p> <p>An existing <code>StartConfigRulesEvaluation</code> call for the specified rules must complete before you can call the API again. If you chose to have Config stream to an Amazon SNS topic, you will receive a <code>ConfigRuleEvaluationStarted</code> notification when the evaluation starts.</p> <note> <p>You don't need to call the <code>StartConfigRulesEvaluation</code> API to run an evaluation for a new rule. When you create a rule, Config evaluates your resources against the rule automatically. </p> </note> <p>The <code>StartConfigRulesEvaluation</code> API is useful if you want to run on-demand evaluations, such as the following example:</p> <ol> <li> <p>You have a custom rule that evaluates your IAM resources every 24 hours.</p> </li> <li> <p>You update your Lambda function to add additional conditions to your rule.</p> </li> <li> <p>Instead of waiting for the next periodic evaluation, you call the <code>StartConfigRulesEvaluation</code> API.</p> </li> <li> <p>Config invokes your Lambda function and evaluates your IAM resources.</p> </li> <li> <p>Your custom rule will still run periodic evaluations every 24 hours.</p> </li> </ol>",
        operationId: 'StartConfigRulesEvaluation',
      },
    },
  )
