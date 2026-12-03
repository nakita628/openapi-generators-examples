import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatusesHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatusesHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePackStatuses',
    postXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatusesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
