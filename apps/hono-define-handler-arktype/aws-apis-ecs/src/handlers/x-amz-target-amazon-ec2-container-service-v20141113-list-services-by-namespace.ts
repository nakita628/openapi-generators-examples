import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113ListServicesByNamespaceHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113ListServicesByNamespaceHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListServicesByNamespace',
    postXAmzTargetAmazonEC2ContainerServiceV20141113ListServicesByNamespaceHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
