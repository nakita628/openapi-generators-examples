import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteServiceHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DeleteServiceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteService',
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteServiceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
