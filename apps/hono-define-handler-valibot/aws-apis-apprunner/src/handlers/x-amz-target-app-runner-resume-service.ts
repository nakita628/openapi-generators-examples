import { Hono } from 'hono'
import { postXAmzTargetAppRunnerResumeServiceHandler } from '../routes'

export const xAmzTargetAppRunnerResumeServiceHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.ResumeService',
  postXAmzTargetAppRunnerResumeServiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
