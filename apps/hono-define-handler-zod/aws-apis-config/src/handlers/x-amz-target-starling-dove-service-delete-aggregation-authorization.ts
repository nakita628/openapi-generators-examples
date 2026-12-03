import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDeleteAggregationAuthorizationHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDeleteAggregationAuthorizationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteAggregationAuthorization',
  postXAmzTargetStarlingDoveServiceDeleteAggregationAuthorizationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
