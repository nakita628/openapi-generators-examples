import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRuleHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRuleHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByConfigRule',
  postXAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRuleHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
