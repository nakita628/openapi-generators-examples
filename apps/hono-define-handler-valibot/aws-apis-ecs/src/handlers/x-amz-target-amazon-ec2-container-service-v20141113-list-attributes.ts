import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113ListAttributesHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113ListAttributesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListAttributes',
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListAttributesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
