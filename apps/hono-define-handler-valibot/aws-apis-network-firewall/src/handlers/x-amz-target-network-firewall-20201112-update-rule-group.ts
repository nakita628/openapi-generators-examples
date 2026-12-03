import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112UpdateRuleGroupHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112UpdateRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup',
  postXAmzTargetNetworkFirewall20201112UpdateRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
