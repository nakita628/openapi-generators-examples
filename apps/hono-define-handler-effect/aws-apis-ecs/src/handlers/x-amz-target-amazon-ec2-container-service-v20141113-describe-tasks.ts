import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTasksHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DescribeTasksHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeTasks',
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTasksHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
