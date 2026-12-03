import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionFamiliesHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113ListTaskDefinitionFamiliesHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListTaskDefinitionFamilies',
    postXAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionFamiliesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
