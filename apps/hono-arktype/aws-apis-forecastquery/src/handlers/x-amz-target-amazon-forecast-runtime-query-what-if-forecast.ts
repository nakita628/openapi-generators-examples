import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { QueryWhatIfForecastRequestSchema } from '../components'

export const xAmzTargetAmazonForecastRuntimeQueryWhatIfForecastHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast',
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
      'x-amz-target': "'AmazonForecastRuntime.QueryWhatIfForecast'",
    }),
  ),
  sValidator('json', QueryWhatIfForecastRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
