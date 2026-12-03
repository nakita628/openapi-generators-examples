import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicyHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicyHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetOrganizationCustomRulePolicy',
  postXAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
