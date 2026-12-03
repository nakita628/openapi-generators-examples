import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateDatasetGroupRequestSchema } from '../components'

export const xAmzTargetAmazonForecastUpdateDatasetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.UpdateDatasetGroup',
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
      'x-amz-target': "'AmazonForecast.UpdateDatasetGroup'",
    }),
  ),
  sValidator('json', UpdateDatasetGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
