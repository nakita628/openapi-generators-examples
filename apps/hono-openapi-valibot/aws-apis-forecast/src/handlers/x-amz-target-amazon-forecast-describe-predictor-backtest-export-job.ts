import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribePredictorBacktestExportJobResponseSchema,
  DescribePredictorBacktestExportJobRequestSchema,
} from '../components'

export const xAmzTargetAmazonForecastDescribePredictorBacktestExportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob',
  describeRoute({
    operationId: 'DescribePredictorBacktestExportJob',
    description:
      '<p>Describes a predictor backtest export job created using the <a>CreatePredictorBacktestExportJob</a> operation.</p> <p>In addition to listing the properties provided by the user in the <code>CreatePredictorBacktestExportJob</code> request, this operation lists the following properties:</p> <ul> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Status</code> </p> </li> <li> <p> <code>Message</code> (if an error occurred)</p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(DescribePredictorBacktestExportJobResponseSchema),
          },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('AmazonForecast.DescribePredictorBacktestExportJob'),
    }),
  ),
  validator('json', DescribePredictorBacktestExportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
