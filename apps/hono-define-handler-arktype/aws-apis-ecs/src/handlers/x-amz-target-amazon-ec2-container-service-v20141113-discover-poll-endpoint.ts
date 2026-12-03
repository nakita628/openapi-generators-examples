import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113DiscoverPollEndpointHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DiscoverPollEndpointHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DiscoverPollEndpoint',
    postXAmzTargetAmazonEC2ContainerServiceV20141113DiscoverPollEndpointHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
