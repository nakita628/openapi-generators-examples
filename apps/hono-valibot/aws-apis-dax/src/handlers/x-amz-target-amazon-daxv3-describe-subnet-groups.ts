import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeSubnetGroupsRequestSchema } from '../components'

export const xAmzTargetAmazonDaxv3DescribeSubnetGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups',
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
      'x-amz-target': v.literal('AmazonDAXV3.DescribeSubnetGroups'),
    }),
  ),
  sValidator('json', DescribeSubnetGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
