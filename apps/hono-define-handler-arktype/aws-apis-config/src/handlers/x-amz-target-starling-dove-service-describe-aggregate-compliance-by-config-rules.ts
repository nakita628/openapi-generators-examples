import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRulesHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRulesHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConfigRules',
    postXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRulesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
