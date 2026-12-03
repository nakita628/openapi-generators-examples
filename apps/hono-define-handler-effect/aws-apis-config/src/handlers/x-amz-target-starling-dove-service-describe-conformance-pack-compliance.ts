import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeConformancePackComplianceHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeConformancePackComplianceHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance',
    postXAmzTargetStarlingDoveServiceDescribeConformancePackComplianceHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
