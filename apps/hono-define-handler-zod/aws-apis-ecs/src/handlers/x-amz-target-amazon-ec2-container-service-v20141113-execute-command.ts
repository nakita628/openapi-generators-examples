import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113ExecuteCommandHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113ExecuteCommandHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ExecuteCommand',
  postXAmzTargetAmazonEC2ContainerServiceV20141113ExecuteCommandHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
