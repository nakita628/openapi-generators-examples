import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113ListTagsForResourceHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113ListTagsForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListTagsForResource',
    postXAmzTargetAmazonEC2ContainerServiceV20141113ListTagsForResourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
