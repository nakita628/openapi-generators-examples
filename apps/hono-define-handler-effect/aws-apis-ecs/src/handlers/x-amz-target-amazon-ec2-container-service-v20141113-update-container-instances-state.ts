import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerInstancesStateHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113UpdateContainerInstancesStateHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateContainerInstancesState',
    postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerInstancesStateHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
