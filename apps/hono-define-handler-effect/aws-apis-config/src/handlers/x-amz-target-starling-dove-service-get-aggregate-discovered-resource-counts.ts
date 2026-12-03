import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCountsHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCountsHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetAggregateDiscoveredResourceCounts',
    postXAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCountsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
