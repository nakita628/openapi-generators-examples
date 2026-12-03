import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112DeleteFirewallPolicyHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112DeleteFirewallPolicyHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy',
  postXAmzTargetNetworkFirewall20201112DeleteFirewallPolicyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
