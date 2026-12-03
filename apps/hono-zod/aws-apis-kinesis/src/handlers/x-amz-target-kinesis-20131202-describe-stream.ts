import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribeStreamInputSchema } from '../components'

export const xAmzTargetKinesis20131202DescribeStreamHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.DescribeStream',
  sValidator(
    'query',
    z.object({
      Limit: z.string().exactOptional(),
      ExclusiveStartShardId: z.string().exactOptional(),
    }),
  ),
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
      'x-amz-target': z.literal('Kinesis_20131202.DescribeStream'),
    }),
  ),
  sValidator('json', DescribeStreamInputSchema),
  (c) => { throw new Error('Not implemented') },
)
