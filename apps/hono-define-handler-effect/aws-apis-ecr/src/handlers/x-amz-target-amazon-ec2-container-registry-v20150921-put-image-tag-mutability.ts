import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutabilityHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921PutImageTagMutabilityHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutabilityHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
