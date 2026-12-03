import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  InternalServerExceptionSchema,
  DescribeBatchPredictionsOutputSchema,
  DescribeBatchPredictionsInputSchema,
} from '../components'

export const xAmzTargetAmazonMl20141212DescribeBatchPredictionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions',
  describeRoute({
    operationId: 'DescribeBatchPredictions',
    description:
      'Returns a list of <code>BatchPrediction</code> operations that match the search criteria in the request.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeBatchPredictionsOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AmazonML_20141212.DescribeBatchPredictions'),
    }),
  ),
  validator('json', DescribeBatchPredictionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
