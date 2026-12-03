import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814UntagResourceHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20150814.UntagResource',
  postXAmzTargetKinesisAnalytics20150814UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
