import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112ListFirewallPoliciesHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112ListFirewallPoliciesHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies',
  postXAmzTargetNetworkFirewall20201112ListFirewallPoliciesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
