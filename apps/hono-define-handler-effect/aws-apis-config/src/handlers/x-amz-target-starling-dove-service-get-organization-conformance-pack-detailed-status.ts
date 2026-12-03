import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatusHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetOrganizationConformancePackDetailedStatus',
    postXAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatusHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
