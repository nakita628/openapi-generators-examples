import { Hono } from 'hono'
import { postXAmzTargetAppRunnerCreateServiceHandler } from '../routes'

export const xAmzTargetAppRunnerCreateServiceHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.CreateService',
  postXAmzTargetAppRunnerCreateServiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
