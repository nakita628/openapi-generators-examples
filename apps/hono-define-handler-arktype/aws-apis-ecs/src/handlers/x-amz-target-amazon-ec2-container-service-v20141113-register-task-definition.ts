import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113RegisterTaskDefinitionHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113RegisterTaskDefinitionHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.RegisterTaskDefinition',
    postXAmzTargetAmazonEC2ContainerServiceV20141113RegisterTaskDefinitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
