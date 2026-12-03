import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113TagResourceHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.TagResource',
  postXAmzTargetAmazonEC2ContainerServiceV20141113TagResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
