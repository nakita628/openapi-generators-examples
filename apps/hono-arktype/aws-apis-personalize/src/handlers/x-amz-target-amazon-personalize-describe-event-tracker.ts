import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeEventTrackerRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeDescribeEventTrackerHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeEventTracker',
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
      'x-amz-target': "'AmazonPersonalize.DescribeEventTracker'",
    }),
  ),
  sValidator('json', DescribeEventTrackerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
