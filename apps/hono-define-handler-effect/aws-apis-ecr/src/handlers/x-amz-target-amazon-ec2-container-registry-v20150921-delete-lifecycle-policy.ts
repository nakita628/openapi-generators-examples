import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicyHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921DeleteLifecyclePolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicyHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
