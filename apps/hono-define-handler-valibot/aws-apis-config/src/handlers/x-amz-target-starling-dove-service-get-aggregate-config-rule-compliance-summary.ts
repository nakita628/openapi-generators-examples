import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummaryHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummaryHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetAggregateConfigRuleComplianceSummary',
    postXAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummaryHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
