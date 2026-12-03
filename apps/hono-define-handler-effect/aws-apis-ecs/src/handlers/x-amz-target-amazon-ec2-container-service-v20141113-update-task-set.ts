import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskSetHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113UpdateTaskSetHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateTaskSet',
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
