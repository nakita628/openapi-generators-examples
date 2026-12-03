import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterValueExceptionSchema,
  NoSuchConfigRuleExceptionSchema,
  PutEvaluationsResponseSchema,
  PutEvaluationsRequestSchema,
  InvalidResultTokenExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServicePutEvaluationsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutEvaluations',
  describeRoute({
    operationId: 'PutEvaluations',
    description:
      'Used by an Lambda function to deliver evaluation results to Config. This action is required in every Lambda function that is invoked by an Config rule.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutEvaluationsResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '481': {
        description: 'InvalidResultTokenException',
        content: { 'application/json': { schema: resolver(InvalidResultTokenExceptionSchema) } },
      },
      '482': {
        description: 'NoSuchConfigRuleException',
        content: { 'application/json': { schema: resolver(NoSuchConfigRuleExceptionSchema) } },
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
      'x-amz-target': "'StarlingDoveService.PutEvaluations'",
    }),
  ),
  validator('json', PutEvaluationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
