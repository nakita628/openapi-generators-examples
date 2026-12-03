import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceCreateLocationHdfsHandler } from '../routes'

export const xAmzTargetFmrsServiceCreateLocationHdfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationHdfs',
  postXAmzTargetFmrsServiceCreateLocationHdfsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
