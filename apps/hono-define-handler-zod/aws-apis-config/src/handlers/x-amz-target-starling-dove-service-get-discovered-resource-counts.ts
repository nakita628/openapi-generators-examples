import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetDiscoveredResourceCountsHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetDiscoveredResourceCountsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetDiscoveredResourceCounts',
  postXAmzTargetStarlingDoveServiceGetDiscoveredResourceCountsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
