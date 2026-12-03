import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskProtectionHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113UpdateTaskProtectionHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateTaskProtection',
    postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskProtectionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
