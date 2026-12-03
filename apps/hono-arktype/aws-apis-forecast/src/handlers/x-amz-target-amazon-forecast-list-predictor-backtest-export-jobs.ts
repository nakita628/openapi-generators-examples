import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListPredictorBacktestExportJobsRequestSchema } from '../components'

export const xAmzTargetAmazonForecastListPredictorBacktestExportJobsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ListPredictorBacktestExportJobs'",
    }),
  ),
  sValidator('json', ListPredictorBacktestExportJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
