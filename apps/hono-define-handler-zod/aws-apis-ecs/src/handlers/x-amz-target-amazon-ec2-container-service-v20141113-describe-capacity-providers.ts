import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeCapacityProvidersHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DescribeCapacityProvidersHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeCapacityProviders',
    postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeCapacityProvidersHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
