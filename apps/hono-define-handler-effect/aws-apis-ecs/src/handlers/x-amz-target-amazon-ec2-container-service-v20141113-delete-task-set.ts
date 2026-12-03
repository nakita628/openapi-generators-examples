import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskSetHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DeleteTaskSetHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteTaskSet',
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
