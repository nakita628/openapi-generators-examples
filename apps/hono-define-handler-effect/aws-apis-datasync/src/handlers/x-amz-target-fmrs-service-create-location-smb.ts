import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceCreateLocationSmbHandler } from '../routes'

export const xAmzTargetFmrsServiceCreateLocationSmbHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationSmb',
  postXAmzTargetFmrsServiceCreateLocationSmbHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
