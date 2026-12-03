import { Hono } from 'hono'
import { postXAmzTargetAppRunnerUpdateServiceHandler } from '../routes'

export const xAmzTargetAppRunnerUpdateServiceHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.UpdateService',
  postXAmzTargetAppRunnerUpdateServiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
