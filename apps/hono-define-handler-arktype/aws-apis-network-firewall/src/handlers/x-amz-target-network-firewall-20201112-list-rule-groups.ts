import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112ListRuleGroupsHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112ListRuleGroupsHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups',
  postXAmzTargetNetworkFirewall20201112ListRuleGroupsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
