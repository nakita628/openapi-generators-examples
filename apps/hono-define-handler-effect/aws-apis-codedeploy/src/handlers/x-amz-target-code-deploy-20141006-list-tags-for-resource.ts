import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006ListTagsForResourceHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListTagsForResource',
  postXAmzTargetCodeDeploy20141006ListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
