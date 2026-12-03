import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113StartTaskHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113StartTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.StartTask',
  postXAmzTargetAmazonEC2ContainerServiceV20141113StartTaskHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
