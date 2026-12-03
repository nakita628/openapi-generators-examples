import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtectionHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtectionHandler =
  new Hono().post(
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection',
    postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtectionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
