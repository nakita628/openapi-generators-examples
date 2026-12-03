import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101UntagResourceHandler } from '../routes'

export const xAmzTargetTimestream20181101UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.UntagResource',
  postXAmzTargetTimestream20181101UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
