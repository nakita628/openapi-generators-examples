import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112CreateFirewallHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112CreateFirewallHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall',
  postXAmzTargetNetworkFirewall20201112CreateFirewallHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
