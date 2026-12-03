import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteDatasetGroupRequestSchema } from '../components'

export const xAmzTargetAmazonForecastDeleteDatasetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeleteDatasetGroup',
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
      'x-amz-target': "'AmazonForecast.DeleteDatasetGroup'",
    }),
  ),
  sValidator('json', DeleteDatasetGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
