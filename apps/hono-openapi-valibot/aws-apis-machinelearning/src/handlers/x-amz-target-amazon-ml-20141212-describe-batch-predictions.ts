import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ Limit: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AmazonML_20141212.DescribeBatchPredictions'),
    }),
  ),
  validator('json', DescribeBatchPredictionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
