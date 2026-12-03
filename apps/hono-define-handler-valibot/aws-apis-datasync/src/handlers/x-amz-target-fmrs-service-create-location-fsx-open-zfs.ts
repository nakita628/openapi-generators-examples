import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceCreateLocationFsxOpenZfsHandler } from '../routes'

export const xAmzTargetFmrsServiceCreateLocationFsxOpenZfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs',
  postXAmzTargetFmrsServiceCreateLocationFsxOpenZfsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
