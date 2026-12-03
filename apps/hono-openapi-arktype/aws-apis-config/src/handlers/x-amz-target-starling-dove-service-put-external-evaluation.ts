import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterValueExceptionSchema,
  NoSuchConfigRuleExceptionSchema,
  PutExternalEvaluationResponseSchema,
  PutExternalEvaluationRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServicePutExternalEvaluationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutExternalEvaluation',
  describeRoute({
    operationId: 'PutExternalEvaluation',
    description:
      'Add or updates the evaluations for process checks. This API checks if the rule is a process check when the name of the Config rule is provided.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutExternalEvaluationResponseSchema) } },
      },
      '480': {
        description: 'NoSuchConfigRuleException',
        content: { 'application/json': { schema: resolver(NoSuchConfigRuleExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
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
      'x-amz-target': "'StarlingDoveService.PutExternalEvaluation'",
    }),
  ),
  validator('json', PutExternalEvaluationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
