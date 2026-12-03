import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListTagsForResource',
  postXAmzTargetAwsProton20200720ListTagsForResourceHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
