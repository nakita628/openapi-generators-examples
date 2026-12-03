import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests',
    postXAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
