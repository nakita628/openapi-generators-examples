import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeReplicationInstancesMessageSchema } from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeReplicationInstancesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances',
  sValidator('query', v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() }))),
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
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeReplicationInstances'),
    }),
  ),
  sValidator('json', DescribeReplicationInstancesMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
