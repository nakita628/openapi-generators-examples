import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113CreateCapacityProviderHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113CreateCapacityProviderHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.CreateCapacityProvider',
    postXAmzTargetAmazonEC2ContainerServiceV20141113CreateCapacityProviderHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
