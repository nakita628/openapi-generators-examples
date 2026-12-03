import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113ListTasksHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113ListTasksHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListTasks',
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListTasksHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
