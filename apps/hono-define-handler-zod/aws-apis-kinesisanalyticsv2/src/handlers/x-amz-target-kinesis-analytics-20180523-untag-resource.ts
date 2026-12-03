import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523UntagResourceHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.UntagResource',
  postXAmzTargetKinesisAnalytics20180523UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
