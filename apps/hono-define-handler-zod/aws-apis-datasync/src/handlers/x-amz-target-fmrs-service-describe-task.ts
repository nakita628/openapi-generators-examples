import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceDescribeTaskHandler } from '../routes'

export const xAmzTargetFmrsServiceDescribeTaskHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeTask',
  postXAmzTargetFmrsServiceDescribeTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
