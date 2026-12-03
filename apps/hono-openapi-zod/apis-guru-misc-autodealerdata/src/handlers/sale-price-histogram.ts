import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BucketRespSchema, HTTPValidationErrorSchema } from '../components'

export const salePriceHistogramHandler = new Hono().get(
  '/salePriceHistogram',
  describeRoute({
    description:
      'Histogram of the sale price of vehicles over the last 45 days for a given model and region. \nPrice buckets are grouped in units of $1000\nThe available brand, model, and region names can be retrieved from their respective endpoints.',
    operationId: 'getModelSaleBuckets_salePriceHistogram_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(BucketRespSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Histogram of sales price of new vehicles by model',
    tags: ['Pricing Data', 'Starter Plan Or Greater'],
  }),
  validator(
    'query',
    z.object({
      jwt: z.string(),
      modelName: z.string(),
      brandName: z.string(),
      regionName: z.string().default('REGION_STATE_CA').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
