import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeDatasetImportJobRequestSchema } from '../components'

export const xAmzTargetAmazonForecastDescribeDatasetImportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob',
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
      'x-amz-target': "'AmazonForecast.DescribeDatasetImportJob'",
    }),
  ),
  sValidator('json', DescribeDatasetImportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
