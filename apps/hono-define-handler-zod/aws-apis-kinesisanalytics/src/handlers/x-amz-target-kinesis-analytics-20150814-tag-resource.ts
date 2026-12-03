import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814TagResourceHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20150814.TagResource',
  postXAmzTargetKinesisAnalytics20150814TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
