import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceListTasksHandler } from '../routes'

export const xAmzTargetFmrsServiceListTasksHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.ListTasks',
  postXAmzTargetFmrsServiceListTasksHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
