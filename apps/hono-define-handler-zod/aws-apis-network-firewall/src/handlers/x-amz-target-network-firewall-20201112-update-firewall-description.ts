import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription',
  postXAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
