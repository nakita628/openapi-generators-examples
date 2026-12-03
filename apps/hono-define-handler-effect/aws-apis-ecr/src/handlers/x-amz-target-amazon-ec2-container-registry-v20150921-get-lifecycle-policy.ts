import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921GetLifecyclePolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
