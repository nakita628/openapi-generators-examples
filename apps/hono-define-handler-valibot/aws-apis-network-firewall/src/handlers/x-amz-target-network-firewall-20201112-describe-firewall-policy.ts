import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112DescribeFirewallPolicyHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112DescribeFirewallPolicyHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy',
  postXAmzTargetNetworkFirewall20201112DescribeFirewallPolicyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
