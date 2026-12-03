import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServicePutAggregationAuthorizationHandler } from '../routes'

export const xAmzTargetStarlingDoveServicePutAggregationAuthorizationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutAggregationAuthorization',
  postXAmzTargetStarlingDoveServicePutAggregationAuthorizationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
