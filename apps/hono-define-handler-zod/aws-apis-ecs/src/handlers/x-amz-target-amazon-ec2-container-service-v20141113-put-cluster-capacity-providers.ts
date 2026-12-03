import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113PutClusterCapacityProvidersHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113PutClusterCapacityProvidersHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutClusterCapacityProviders',
    postXAmzTargetAmazonEC2ContainerServiceV20141113PutClusterCapacityProvidersHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
