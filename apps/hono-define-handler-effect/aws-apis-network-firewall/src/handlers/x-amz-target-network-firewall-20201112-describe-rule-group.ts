import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112DescribeRuleGroupHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112DescribeRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup',
  postXAmzTargetNetworkFirewall20201112DescribeRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
