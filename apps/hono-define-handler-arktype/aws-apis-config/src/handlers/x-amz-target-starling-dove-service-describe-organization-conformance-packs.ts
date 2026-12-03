import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacksHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacksHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePacks',
    postXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacksHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
