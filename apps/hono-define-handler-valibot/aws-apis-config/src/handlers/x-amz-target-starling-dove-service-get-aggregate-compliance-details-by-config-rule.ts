import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRuleHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRuleHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetAggregateComplianceDetailsByConfigRule',
    postXAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRuleHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
