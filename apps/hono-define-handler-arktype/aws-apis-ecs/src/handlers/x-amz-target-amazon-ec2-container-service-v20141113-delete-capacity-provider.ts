import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteCapacityProviderHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DeleteCapacityProviderHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteCapacityProvider',
    postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteCapacityProviderHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
