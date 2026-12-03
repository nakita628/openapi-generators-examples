import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921UntagResourceHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UntagResource',
  postXAmzTargetAmazonEC2ContainerRegistryV20150921UntagResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
