import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceCancelTaskExecutionHandler } from '../routes'

export const xAmzTargetFmrsServiceCancelTaskExecutionHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CancelTaskExecution',
  postXAmzTargetFmrsServiceCancelTaskExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
