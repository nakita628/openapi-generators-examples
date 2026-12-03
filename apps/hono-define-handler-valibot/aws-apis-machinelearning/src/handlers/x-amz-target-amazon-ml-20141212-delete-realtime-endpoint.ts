import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212DeleteRealtimeEndpointHandler } from '../routes'

export const xAmzTargetAmazonMl20141212DeleteRealtimeEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint',
  postXAmzTargetAmazonML20141212DeleteRealtimeEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
