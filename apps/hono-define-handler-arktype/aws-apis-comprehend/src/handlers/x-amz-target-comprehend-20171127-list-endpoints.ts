import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListEndpointsHandler } from '../routes'

export const xAmzTargetComprehend20171127ListEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListEndpoints',
  postXAmzTargetComprehend20171127ListEndpointsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
