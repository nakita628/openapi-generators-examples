import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionsHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113ListTaskDefinitionsHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListTaskDefinitions',
    postXAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
