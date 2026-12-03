import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  GetEvaluationOutputSchema,
  GetEvaluationInputSchema,
} from '../components'

export const xAmzTargetAmazonMl20141212GetEvaluationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.GetEvaluation',
  describeRoute({
    operationId: 'GetEvaluation',
    description:
      'Returns an <code>Evaluation</code> that includes metadata as well as the current status of the <code>Evaluation</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetEvaluationOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': "'AmazonML_20141212.GetEvaluation'",
    }),
  ),
  validator('json', GetEvaluationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
