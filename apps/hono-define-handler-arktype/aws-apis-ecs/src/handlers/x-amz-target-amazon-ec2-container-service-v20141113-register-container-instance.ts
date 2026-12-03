import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113RegisterContainerInstanceHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113RegisterContainerInstanceHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.RegisterContainerInstance',
    postXAmzTargetAmazonEC2ContainerServiceV20141113RegisterContainerInstanceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
