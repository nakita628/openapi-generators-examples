import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateServicePrimaryTaskSetHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113UpdateServicePrimaryTaskSetHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateServicePrimaryTaskSet',
    postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateServicePrimaryTaskSetHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
