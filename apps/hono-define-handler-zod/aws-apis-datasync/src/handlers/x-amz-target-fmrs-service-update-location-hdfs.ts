import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceUpdateLocationHdfsHandler } from '../routes'

export const xAmzTargetFmrsServiceUpdateLocationHdfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.UpdateLocationHdfs',
  postXAmzTargetFmrsServiceUpdateLocationHdfsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
