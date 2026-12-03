import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112DeleteFirewallHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112DeleteFirewallHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall',
  postXAmzTargetNetworkFirewall20201112DeleteFirewallHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
