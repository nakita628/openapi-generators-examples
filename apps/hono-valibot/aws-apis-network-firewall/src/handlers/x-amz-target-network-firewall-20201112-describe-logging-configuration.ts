import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeLoggingConfigurationRequestSchema } from '../components'

export const xAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration',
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
      'x-amz-target': v.literal('NetworkFirewall_20201112.DescribeLoggingConfiguration'),
    }),
  ),
  sValidator('json', DescribeLoggingConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
