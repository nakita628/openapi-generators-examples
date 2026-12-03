import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicyHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921PutLifecyclePolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicyHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
