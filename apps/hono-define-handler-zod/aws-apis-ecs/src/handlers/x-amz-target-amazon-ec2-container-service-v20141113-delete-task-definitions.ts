import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskDefinitionsHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DeleteTaskDefinitionsHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteTaskDefinitions',
    postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskDefinitionsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
