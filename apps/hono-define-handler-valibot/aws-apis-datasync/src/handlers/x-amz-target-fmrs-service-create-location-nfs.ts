import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceCreateLocationNfsHandler } from '../routes'

export const xAmzTargetFmrsServiceCreateLocationNfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationNfs',
  postXAmzTargetFmrsServiceCreateLocationNfsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
