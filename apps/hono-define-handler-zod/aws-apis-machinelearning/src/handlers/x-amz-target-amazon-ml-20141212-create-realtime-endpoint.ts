import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212CreateRealtimeEndpointHandler } from '../routes'

export const xAmzTargetAmazonMl20141212CreateRealtimeEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint',
  postXAmzTargetAmazonML20141212CreateRealtimeEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
