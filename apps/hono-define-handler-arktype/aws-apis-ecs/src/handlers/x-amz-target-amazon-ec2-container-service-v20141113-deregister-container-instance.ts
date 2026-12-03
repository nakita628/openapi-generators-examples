import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113DeregisterContainerInstanceHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DeregisterContainerInstanceHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeregisterContainerInstance',
    postXAmzTargetAmazonEC2ContainerServiceV20141113DeregisterContainerInstanceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
