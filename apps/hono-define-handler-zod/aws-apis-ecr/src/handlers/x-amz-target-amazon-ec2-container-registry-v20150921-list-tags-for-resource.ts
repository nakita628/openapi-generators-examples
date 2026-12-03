import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921ListTagsForResourceHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921ListTagsForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListTagsForResource',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921ListTagsForResourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
