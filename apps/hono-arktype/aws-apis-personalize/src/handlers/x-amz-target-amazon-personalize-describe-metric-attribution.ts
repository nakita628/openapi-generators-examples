import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeMetricAttributionRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeDescribeMetricAttributionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeMetricAttribution',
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
      'x-amz-target': "'AmazonPersonalize.DescribeMetricAttribution'",
    }),
  ),
  sValidator('json', DescribeMetricAttributionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
