import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceCreateLocationFsxLustreHandler } from '../routes'

export const xAmzTargetFmrsServiceCreateLocationFsxLustreHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationFsxLustre',
  postXAmzTargetFmrsServiceCreateLocationFsxLustreHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
