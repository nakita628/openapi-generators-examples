import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NoSuchConfigRuleExceptionSchema,
  ResourceInUseExceptionSchema,
  DeleteEvaluationResultsResponseSchema,
  DeleteEvaluationResultsRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteEvaluationResultsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults',
  describeRoute({
    operationId: 'DeleteEvaluationResults',
    description:
      'Deletes the evaluation results for the specified Config rule. You can specify one Config rule per request. After you delete the evaluation results, you can call the <a>StartConfigRulesEvaluation</a> API to start evaluating your Amazon Web Services resources against the rule.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteEvaluationResultsResponseSchema) },
        },
      },
      '480': {
        description: 'NoSuchConfigRuleException',
        content: { 'application/json': { schema: resolver(NoSuchConfigRuleExceptionSchema) } },
      },
      '481': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteEvaluationResults'",
    }),
  ),
  validator('json', DeleteEvaluationResultsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
