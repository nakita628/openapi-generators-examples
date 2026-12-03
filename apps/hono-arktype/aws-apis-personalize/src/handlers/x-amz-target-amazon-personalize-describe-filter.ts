import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeFilterRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeDescribeFilterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeFilter',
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
      'x-amz-target': "'AmazonPersonalize.DescribeFilter'",
    }),
  ),
  sValidator('json', DescribeFilterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
