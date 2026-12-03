import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListWhatIfForecastsRequestSchema } from '../components'

export const xAmzTargetAmazonForecastListWhatIfForecastsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListWhatIfForecasts',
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
      'x-amz-target': "'AmazonForecast.ListWhatIfForecasts'",
    }),
  ),
  sValidator('json', ListWhatIfForecastsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
