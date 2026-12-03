import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112CreateFirewallPolicyHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112CreateFirewallPolicyHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy',
  postXAmzTargetNetworkFirewall20201112CreateFirewallPolicyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
