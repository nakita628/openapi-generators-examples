import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceUpdateTaskExecutionHandler } from '../routes'

export const xAmzTargetFmrsServiceUpdateTaskExecutionHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.UpdateTaskExecution',
  postXAmzTargetFmrsServiceUpdateTaskExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
