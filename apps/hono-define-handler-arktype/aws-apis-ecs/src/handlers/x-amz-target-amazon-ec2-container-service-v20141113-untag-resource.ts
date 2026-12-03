import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113UntagResourceHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UntagResource',
  postXAmzTargetAmazonEC2ContainerServiceV20141113UntagResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
