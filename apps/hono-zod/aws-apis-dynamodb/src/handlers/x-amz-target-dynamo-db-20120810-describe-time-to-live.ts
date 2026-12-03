import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribeTimeToLiveInputSchema } from '../components'

export const xAmzTargetDynamoDb20120810DescribeTimeToLiveHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DynamoDB_20120810.DescribeTimeToLive'),
    }),
  ),
  sValidator('json', DescribeTimeToLiveInputSchema),
  (c) => { throw new Error('Not implemented') },
)
