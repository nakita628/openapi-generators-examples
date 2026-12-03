import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523TagResourceHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.TagResource',
  postXAmzTargetKinesisAnalytics20180523TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
