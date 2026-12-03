import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribeRuleGroupMetadataRequestSchema } from '../components'

export const xAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata',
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
      'x-amz-target': z.literal('NetworkFirewall_20201112.DescribeRuleGroupMetadata'),
    }),
  ),
  sValidator('json', DescribeRuleGroupMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
