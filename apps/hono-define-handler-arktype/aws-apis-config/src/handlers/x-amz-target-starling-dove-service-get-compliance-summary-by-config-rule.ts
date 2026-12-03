import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRuleHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRuleHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByConfigRule',
  postXAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRuleHandler(
    async (c, { header }) => { throw new Error('Not implemented') },
  ),
)
