import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113ListContainerInstancesHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113ListContainerInstancesHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListContainerInstances',
    postXAmzTargetAmazonEC2ContainerServiceV20141113ListContainerInstancesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
