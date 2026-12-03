import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113CreateTaskSetHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113CreateTaskSetHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.CreateTaskSet',
  postXAmzTargetAmazonEC2ContainerServiceV20141113CreateTaskSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
