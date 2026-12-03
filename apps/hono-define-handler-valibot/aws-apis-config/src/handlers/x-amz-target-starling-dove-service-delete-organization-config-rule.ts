import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDeleteOrganizationConfigRuleHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDeleteOrganizationConfigRuleHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteOrganizationConfigRule',
  postXAmzTargetStarlingDoveServiceDeleteOrganizationConfigRuleHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
