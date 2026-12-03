import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribeScheduledQueryRequestSchema } from '../components'

export const xAmzTargetTimestream20181101DescribeScheduledQueryHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery',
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
      'x-amz-target': z.literal('Timestream_20181101.DescribeScheduledQuery'),
    }),
  ),
  sValidator('json', DescribeScheduledQueryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
