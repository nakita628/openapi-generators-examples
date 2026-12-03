import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112UpdateFirewallPolicyHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy',
  postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
