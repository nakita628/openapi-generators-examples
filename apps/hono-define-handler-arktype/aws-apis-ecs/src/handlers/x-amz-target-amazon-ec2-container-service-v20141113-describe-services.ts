import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeServicesHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DescribeServicesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeServices',
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeServicesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
