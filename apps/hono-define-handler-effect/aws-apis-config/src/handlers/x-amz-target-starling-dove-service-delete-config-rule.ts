import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDeleteConfigRuleHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDeleteConfigRuleHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteConfigRule',
  postXAmzTargetStarlingDoveServiceDeleteConfigRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
