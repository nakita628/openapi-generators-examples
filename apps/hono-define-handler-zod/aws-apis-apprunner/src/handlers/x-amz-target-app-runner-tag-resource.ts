import { Hono } from 'hono'
import { postXAmzTargetAppRunnerTagResourceHandler } from '../routes'

export const xAmzTargetAppRunnerTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.TagResource',
  postXAmzTargetAppRunnerTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
