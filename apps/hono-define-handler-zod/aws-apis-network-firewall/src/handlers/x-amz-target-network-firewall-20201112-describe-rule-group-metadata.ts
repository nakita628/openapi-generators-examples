import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata',
  postXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
