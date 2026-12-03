import { Hono } from 'hono'
import { postXAmzTargetAppRunnerPauseServiceHandler } from '../routes'

export const xAmzTargetAppRunnerPauseServiceHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.PauseService',
  postXAmzTargetAppRunnerPauseServiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
