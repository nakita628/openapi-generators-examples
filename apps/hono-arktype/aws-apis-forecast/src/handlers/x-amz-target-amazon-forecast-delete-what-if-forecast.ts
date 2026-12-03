import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteWhatIfForecastRequestSchema } from '../components'

export const xAmzTargetAmazonForecastDeleteWhatIfForecastHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast',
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
      'x-amz-target': "'AmazonForecast.DeleteWhatIfForecast'",
    }),
  ),
  sValidator('json', DeleteWhatIfForecastRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
