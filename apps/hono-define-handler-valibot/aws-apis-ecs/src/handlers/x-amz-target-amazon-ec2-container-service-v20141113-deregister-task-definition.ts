import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113DeregisterTaskDefinitionHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DeregisterTaskDefinitionHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeregisterTaskDefinition',
    postXAmzTargetAmazonEC2ContainerServiceV20141113DeregisterTaskDefinitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
