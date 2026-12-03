import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceDeleteTaskHandler } from '../routes'

export const xAmzTargetFmrsServiceDeleteTaskHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DeleteTask',
  postXAmzTargetFmrsServiceDeleteTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
