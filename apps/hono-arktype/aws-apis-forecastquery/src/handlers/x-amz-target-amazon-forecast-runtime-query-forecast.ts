import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { QueryForecastRequestSchema } from '../components'

export const xAmzTargetAmazonForecastRuntimeQueryForecastHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecastRuntime.QueryForecast',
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
      'x-amz-target': "'AmazonForecastRuntime.QueryForecast'",
    }),
  ),
  sValidator('json', QueryForecastRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
