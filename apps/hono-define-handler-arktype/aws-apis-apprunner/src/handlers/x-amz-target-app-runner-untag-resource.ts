import { Hono } from 'hono'
import { postXAmzTargetAppRunnerUntagResourceHandler } from '../routes'

export const xAmzTargetAppRunnerUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.UntagResource',
  postXAmzTargetAppRunnerUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
