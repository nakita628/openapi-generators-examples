import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetCustomRulePolicyHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetCustomRulePolicyHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetCustomRulePolicy',
  postXAmzTargetStarlingDoveServiceGetCustomRulePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
