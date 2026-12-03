import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskSetsHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DescribeTaskSetsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeTaskSets',
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskSetsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
