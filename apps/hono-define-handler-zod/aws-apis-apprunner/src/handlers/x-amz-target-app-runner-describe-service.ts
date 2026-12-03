import { Hono } from 'hono'
import { postXAmzTargetAppRunnerDescribeServiceHandler } from '../routes'

export const xAmzTargetAppRunnerDescribeServiceHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DescribeService',
  postXAmzTargetAppRunnerDescribeServiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
