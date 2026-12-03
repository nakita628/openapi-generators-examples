import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113CreateServiceHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113CreateServiceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.CreateService',
  postXAmzTargetAmazonEC2ContainerServiceV20141113CreateServiceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
