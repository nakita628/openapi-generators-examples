import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeGlobalTableInputSchema } from '../components'

export const xAmzTargetDynamoDb20120810DescribeGlobalTableHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('DynamoDB_20120810.DescribeGlobalTable'),
    }),
  ),
  sValidator('json', DescribeGlobalTableInputSchema),
  (c) => { throw new Error('Not implemented') },
)
