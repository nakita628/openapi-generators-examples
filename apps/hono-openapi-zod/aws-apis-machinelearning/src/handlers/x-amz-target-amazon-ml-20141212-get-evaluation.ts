import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonML_20141212.GetEvaluation'),
    }),
  ),
  validator('json', GetEvaluationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
