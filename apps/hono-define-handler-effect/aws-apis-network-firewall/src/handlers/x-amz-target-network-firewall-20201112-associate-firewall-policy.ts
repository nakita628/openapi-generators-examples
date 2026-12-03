import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112AssociateFirewallPolicyHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112AssociateFirewallPolicyHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy',
  postXAmzTargetNetworkFirewall20201112AssociateFirewallPolicyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
