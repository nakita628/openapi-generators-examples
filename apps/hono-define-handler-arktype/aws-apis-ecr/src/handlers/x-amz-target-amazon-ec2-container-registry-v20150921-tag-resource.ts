import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921TagResourceHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.TagResource',
  postXAmzTargetAmazonEC2ContainerRegistryV20150921TagResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
