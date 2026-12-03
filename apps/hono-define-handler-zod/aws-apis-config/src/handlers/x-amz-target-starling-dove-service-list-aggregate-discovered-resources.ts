import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceListAggregateDiscoveredResourcesHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceListAggregateDiscoveredResourcesHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.ListAggregateDiscoveredResources',
  postXAmzTargetStarlingDoveServiceListAggregateDiscoveredResourcesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
