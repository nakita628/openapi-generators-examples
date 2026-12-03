import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceUpdateLocationNfsHandler } from '../routes'

export const xAmzTargetFmrsServiceUpdateLocationNfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.UpdateLocationNfs',
  postXAmzTargetFmrsServiceUpdateLocationNfsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
