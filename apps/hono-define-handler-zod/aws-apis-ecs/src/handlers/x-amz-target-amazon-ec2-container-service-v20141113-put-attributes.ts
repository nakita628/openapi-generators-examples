import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113PutAttributesHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113PutAttributesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutAttributes',
  postXAmzTargetAmazonEC2ContainerServiceV20141113PutAttributesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
