import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeForecastExportJobRequestSchema } from '../components'

export const xAmzTargetAmazonForecastDescribeForecastExportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeForecastExportJob',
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
      'x-amz-target': "'AmazonForecast.DescribeForecastExportJob'",
    }),
  ),
  sValidator('json', DescribeForecastExportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
