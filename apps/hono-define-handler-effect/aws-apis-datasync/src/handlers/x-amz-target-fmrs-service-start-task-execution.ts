import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceStartTaskExecutionHandler } from '../routes'

export const xAmzTargetFmrsServiceStartTaskExecutionHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.StartTaskExecution',
  postXAmzTargetFmrsServiceStartTaskExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
