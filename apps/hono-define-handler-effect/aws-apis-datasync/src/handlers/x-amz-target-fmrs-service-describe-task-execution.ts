import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceDescribeTaskExecutionHandler } from '../routes'

export const xAmzTargetFmrsServiceDescribeTaskExecutionHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeTaskExecution',
  postXAmzTargetFmrsServiceDescribeTaskExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
