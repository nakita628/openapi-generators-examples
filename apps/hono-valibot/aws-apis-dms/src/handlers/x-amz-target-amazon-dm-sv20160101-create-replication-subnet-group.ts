import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateReplicationSubnetGroupMessageSchema } from '../components'

export const xAmzTargetAmazonDmSv20160101CreateReplicationSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup',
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
      'x-amz-target': v.literal('AmazonDMSv20160101.CreateReplicationSubnetGroup'),
    }),
  ),
  sValidator('json', CreateReplicationSubnetGroupMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
