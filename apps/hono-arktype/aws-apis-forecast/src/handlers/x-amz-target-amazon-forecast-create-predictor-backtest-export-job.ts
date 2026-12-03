import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreatePredictorBacktestExportJobRequestSchema } from '../components'

export const xAmzTargetAmazonForecastCreatePredictorBacktestExportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob',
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
      'x-amz-target': "'AmazonForecast.CreatePredictorBacktestExportJob'",
    }),
  ),
  sValidator('json', CreatePredictorBacktestExportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
