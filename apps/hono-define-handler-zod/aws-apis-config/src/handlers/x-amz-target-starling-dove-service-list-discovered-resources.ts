import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceListDiscoveredResourcesHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceListDiscoveredResourcesHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.ListDiscoveredResources',
  postXAmzTargetStarlingDoveServiceListDiscoveredResourcesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
