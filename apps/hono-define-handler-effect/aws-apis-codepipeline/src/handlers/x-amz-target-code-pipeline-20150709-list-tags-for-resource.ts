import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709ListTagsForResourceHandler } from '../routes'

export const xAmzTargetCodePipeline20150709ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.ListTagsForResource',
  postXAmzTargetCodePipeline20150709ListTagsForResourceHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
