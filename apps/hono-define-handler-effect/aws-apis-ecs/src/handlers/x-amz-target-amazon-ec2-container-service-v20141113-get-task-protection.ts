import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113GetTaskProtectionHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113GetTaskProtectionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.GetTaskProtection',
  postXAmzTargetAmazonEC2ContainerServiceV20141113GetTaskProtectionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
