import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateServiceHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113UpdateServiceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateService',
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateServiceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
