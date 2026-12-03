import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateCapacityProviderHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113UpdateCapacityProviderHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateCapacityProvider',
    postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateCapacityProviderHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
