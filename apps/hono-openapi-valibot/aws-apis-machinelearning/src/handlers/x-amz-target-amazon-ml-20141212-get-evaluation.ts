import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonML_20141212.GetEvaluation'),
    }),
  ),
  validator('json', GetEvaluationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
