import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeMonitorRequestSchema } from '../components'

export const xAmzTargetAmazonForecastDescribeMonitorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeMonitor',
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
      'x-amz-target': "'AmazonForecast.DescribeMonitor'",
    }),
  ),
  sValidator('json', DescribeMonitorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
