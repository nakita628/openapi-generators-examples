import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101TagResourceHandler } from '../routes'

export const xAmzTargetTimestream20181101TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.TagResource',
  postXAmzTargetTimestream20181101TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
