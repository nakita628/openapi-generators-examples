import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteAttributesHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DeleteAttributesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteAttributes',
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteAttributesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
