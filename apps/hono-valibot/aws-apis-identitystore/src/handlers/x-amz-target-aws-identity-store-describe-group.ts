import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeGroupRequestSchema } from '../components'

export const xAmzTargetAwsIdentityStoreDescribeGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.DescribeGroup',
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
      'x-amz-target': v.literal('AWSIdentityStore.DescribeGroup'),
    }),
  ),
  sValidator('json', DescribeGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
