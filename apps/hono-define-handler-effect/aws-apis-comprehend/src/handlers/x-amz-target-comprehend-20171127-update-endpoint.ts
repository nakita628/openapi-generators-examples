import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127UpdateEndpointHandler } from '../routes'

export const xAmzTargetComprehend20171127UpdateEndpointHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.UpdateEndpoint',
  postXAmzTargetComprehend20171127UpdateEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
