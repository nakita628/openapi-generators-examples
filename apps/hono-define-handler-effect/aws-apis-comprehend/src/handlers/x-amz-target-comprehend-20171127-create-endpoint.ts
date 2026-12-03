import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127CreateEndpointHandler } from '../routes'

export const xAmzTargetComprehend20171127CreateEndpointHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.CreateEndpoint',
  postXAmzTargetComprehend20171127CreateEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
