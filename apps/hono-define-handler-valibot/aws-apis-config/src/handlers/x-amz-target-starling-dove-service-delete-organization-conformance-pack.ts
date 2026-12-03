import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDeleteOrganizationConformancePackHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDeleteOrganizationConformancePackHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DeleteOrganizationConformancePack',
    postXAmzTargetStarlingDoveServiceDeleteOrganizationConformancePackHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
