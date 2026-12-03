import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101DescribeEndpointsHandler } from '../routes'

export const xAmzTargetTimestream20181101DescribeEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.DescribeEndpoints',
  postXAmzTargetTimestream20181101DescribeEndpointsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
