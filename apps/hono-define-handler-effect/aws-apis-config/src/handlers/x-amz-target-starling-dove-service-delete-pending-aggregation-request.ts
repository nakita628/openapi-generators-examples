import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDeletePendingAggregationRequestHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDeletePendingAggregationRequestHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeletePendingAggregationRequest',
  postXAmzTargetStarlingDoveServiceDeletePendingAggregationRequestHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
