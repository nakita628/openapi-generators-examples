import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListPredictorsRequestSchema } from '../components'

export const xAmzTargetAmazonForecastListPredictorsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListPredictors',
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
      'x-amz-target': "'AmazonForecast.ListPredictors'",
    }),
  ),
  sValidator('json', ListPredictorsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
