import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112CreateRuleGroupHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112CreateRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup',
  postXAmzTargetNetworkFirewall20201112CreateRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
