import { Hono } from 'hono'
import { postXAmzTargetAppRunnerListTagsForResourceHandler } from '../routes'

export const xAmzTargetAppRunnerListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.ListTagsForResource',
  postXAmzTargetAppRunnerListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
