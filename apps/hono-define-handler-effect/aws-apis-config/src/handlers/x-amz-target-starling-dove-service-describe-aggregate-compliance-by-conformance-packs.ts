import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacksHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacksHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConformancePacks',
    postXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacksHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
