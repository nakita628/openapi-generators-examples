import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112DeleteRuleGroupHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112DeleteRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup',
  postXAmzTargetNetworkFirewall20201112DeleteRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
