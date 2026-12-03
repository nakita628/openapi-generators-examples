import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceCreateLocationS3Handler } from '../routes'

export const xAmzTargetFmrsServiceCreateLocationS3Handler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationS3',
  postXAmzTargetFmrsServiceCreateLocationS3Handler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
