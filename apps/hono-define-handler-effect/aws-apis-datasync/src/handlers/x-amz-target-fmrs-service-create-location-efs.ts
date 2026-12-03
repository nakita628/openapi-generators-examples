import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceCreateLocationEfsHandler } from '../routes'

export const xAmzTargetFmrsServiceCreateLocationEfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationEfs',
  postXAmzTargetFmrsServiceCreateLocationEfsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
