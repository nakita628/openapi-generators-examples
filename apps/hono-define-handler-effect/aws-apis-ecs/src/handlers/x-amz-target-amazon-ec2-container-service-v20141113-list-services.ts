import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113ListServicesHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113ListServicesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListServices',
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListServicesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
