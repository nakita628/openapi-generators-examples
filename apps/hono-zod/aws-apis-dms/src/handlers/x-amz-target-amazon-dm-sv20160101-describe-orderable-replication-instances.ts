import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribeOrderableReplicationInstancesMessageSchema } from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeOrderableReplicationInstancesHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances',
    sValidator(
      'query',
      z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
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
        'x-amz-target': z.literal('AmazonDMSv20160101.DescribeOrderableReplicationInstances'),
      }),
    ),
    sValidator('json', DescribeOrderableReplicationInstancesMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
