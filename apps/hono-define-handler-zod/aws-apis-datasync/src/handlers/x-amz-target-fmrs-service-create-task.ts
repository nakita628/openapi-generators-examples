import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceCreateTaskHandler } from '../routes'

export const xAmzTargetFmrsServiceCreateTaskHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateTask',
  postXAmzTargetFmrsServiceCreateTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
