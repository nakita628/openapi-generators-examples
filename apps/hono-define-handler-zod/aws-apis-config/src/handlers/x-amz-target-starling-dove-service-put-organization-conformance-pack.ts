import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServicePutOrganizationConformancePackHandler } from '../routes'

export const xAmzTargetStarlingDoveServicePutOrganizationConformancePackHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutOrganizationConformancePack',
  postXAmzTargetStarlingDoveServicePutOrganizationConformancePackHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
