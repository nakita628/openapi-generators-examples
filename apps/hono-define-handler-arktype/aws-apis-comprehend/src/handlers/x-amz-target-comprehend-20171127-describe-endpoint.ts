import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DescribeEndpointHandler } from '../routes'

export const xAmzTargetComprehend20171127DescribeEndpointHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeEndpoint',
  postXAmzTargetComprehend20171127DescribeEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
