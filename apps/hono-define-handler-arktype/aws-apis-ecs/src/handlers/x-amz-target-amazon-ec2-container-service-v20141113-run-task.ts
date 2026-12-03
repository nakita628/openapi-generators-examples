import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113RunTaskHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113RunTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.RunTask',
  postXAmzTargetAmazonEC2ContainerServiceV20141113RunTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
