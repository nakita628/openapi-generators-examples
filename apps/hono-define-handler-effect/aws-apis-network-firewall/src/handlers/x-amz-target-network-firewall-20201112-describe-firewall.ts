import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112DescribeFirewallHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112DescribeFirewallHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall',
  postXAmzTargetNetworkFirewall20201112DescribeFirewallHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
