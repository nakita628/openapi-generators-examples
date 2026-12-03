import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceUpdateLocationSmbHandler } from '../routes'

export const xAmzTargetFmrsServiceUpdateLocationSmbHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.UpdateLocationSmb',
  postXAmzTargetFmrsServiceUpdateLocationSmbHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
