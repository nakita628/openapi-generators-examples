import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtectionHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtectionHandler =
  new Hono().post(
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection',
    postXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtectionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
