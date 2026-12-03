import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112ListFirewallsHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112ListFirewallsHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls',
  postXAmzTargetNetworkFirewall20201112ListFirewallsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
