import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DeleteEndpointHandler } from '../routes'

export const xAmzTargetComprehend20171127DeleteEndpointHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DeleteEndpoint',
  postXAmzTargetComprehend20171127DeleteEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
