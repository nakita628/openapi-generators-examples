import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814ListTagsForResourceHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource',
  postXAmzTargetKinesisAnalytics20150814ListTagsForResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
