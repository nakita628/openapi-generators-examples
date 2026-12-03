import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceUpdateTaskHandler } from '../routes'

export const xAmzTargetFmrsServiceUpdateTaskHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.UpdateTask',
  postXAmzTargetFmrsServiceUpdateTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
