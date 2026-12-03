import { Hono } from 'hono'
import { postXAmzTargetAppRunnerDeleteServiceHandler } from '../routes'

export const xAmzTargetAppRunnerDeleteServiceHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DeleteService',
  postXAmzTargetAppRunnerDeleteServiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
