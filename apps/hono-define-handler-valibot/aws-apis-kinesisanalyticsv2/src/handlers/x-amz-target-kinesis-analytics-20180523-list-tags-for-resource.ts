import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523ListTagsForResourceHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource',
  postXAmzTargetKinesisAnalytics20180523ListTagsForResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
