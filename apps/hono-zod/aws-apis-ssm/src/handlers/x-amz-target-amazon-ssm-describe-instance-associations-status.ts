import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribeInstanceAssociationsStatusRequestSchema } from '../components'

export const xAmzTargetAmazonSsmDescribeInstanceAssociationsStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus',
  sValidator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('AmazonSSM.DescribeInstanceAssociationsStatus'),
    }),
  ),
  sValidator('json', DescribeInstanceAssociationsStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
