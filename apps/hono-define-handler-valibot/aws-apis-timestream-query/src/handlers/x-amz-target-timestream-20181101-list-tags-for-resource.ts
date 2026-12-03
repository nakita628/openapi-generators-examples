import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101ListTagsForResourceHandler } from '../routes'

export const xAmzTargetTimestream20181101ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.ListTagsForResource',
  postXAmzTargetTimestream20181101ListTagsForResourceHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
