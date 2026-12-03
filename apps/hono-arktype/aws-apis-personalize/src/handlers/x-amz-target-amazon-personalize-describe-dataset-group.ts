import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeDatasetGroupRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeDescribeDatasetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeDatasetGroup',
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
      'x-amz-target': "'AmazonPersonalize.DescribeDatasetGroup'",
    }),
  ),
  sValidator('json', DescribeDatasetGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
