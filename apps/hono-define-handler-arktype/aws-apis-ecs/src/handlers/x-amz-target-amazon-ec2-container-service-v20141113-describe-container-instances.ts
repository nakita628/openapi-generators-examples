import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeContainerInstancesHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DescribeContainerInstancesHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeContainerInstances',
    postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeContainerInstancesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
