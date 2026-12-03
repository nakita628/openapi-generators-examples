import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListPredictorBacktestExportJobsResponseSchema,
  ListPredictorBacktestExportJobsRequestSchema,
} from '../components'

export const xAmzTargetAmazonForecastListPredictorBacktestExportJobsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs',
  describeRoute({
    operationId: 'ListPredictorBacktestExportJobs',
    description:
      '<p>Returns a list of predictor backtest export jobs created using the <a>CreatePredictorBacktestExportJob</a> operation. This operation returns a summary for each backtest export job. You can filter the list using an array of <a>Filter</a> objects.</p> <p>To retrieve the complete set of properties for a particular backtest export job, use the ARN with the <a>DescribePredictorBacktestExportJob</a> operation.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListPredictorBacktestExportJobsResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AmazonForecast.ListPredictorBacktestExportJobs'),
    }),
  ),
  validator('json', ListPredictorBacktestExportJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
