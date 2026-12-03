import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeHandshakeRequestSchema } from '../components'

export const xAmzTargetAwsOrganizationsV20161128DescribeHandshakeHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake',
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
      'x-amz-target': v.literal('AWSOrganizationsV20161128.DescribeHandshake'),
    }),
  ),
  sValidator('json', DescribeHandshakeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
