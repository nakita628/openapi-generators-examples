import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeSecurityPolicyRequestSchema } from '../components'

export const xAmzTargetTransferServiceDescribeSecurityPolicyHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeSecurityPolicy',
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
      'x-amz-target': v.literal('TransferService.DescribeSecurityPolicy'),
    }),
  ),
  sValidator('json', DescribeSecurityPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
