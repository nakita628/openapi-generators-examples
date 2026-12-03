import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateWhatIfForecastRequestSchema } from '../components'

export const xAmzTargetAmazonForecastCreateWhatIfForecastHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.CreateWhatIfForecast',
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
      'x-amz-target': "'AmazonForecast.CreateWhatIfForecast'",
    }),
  ),
  sValidator('json', CreateWhatIfForecastRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
