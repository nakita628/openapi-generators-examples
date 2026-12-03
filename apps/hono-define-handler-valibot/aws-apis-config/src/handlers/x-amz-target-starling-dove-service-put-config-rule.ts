import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServicePutConfigRuleHandler } from '../routes'

export const xAmzTargetStarlingDoveServicePutConfigRuleHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutConfigRule',
  postXAmzTargetStarlingDoveServicePutConfigRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
