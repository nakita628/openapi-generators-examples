import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServicePutOrganizationConfigRuleHandler } from '../routes'

export const xAmzTargetStarlingDoveServicePutOrganizationConfigRuleHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutOrganizationConfigRule',
  postXAmzTargetStarlingDoveServicePutOrganizationConfigRuleHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
