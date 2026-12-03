import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921StartLifecyclePolicyPreviewHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921StartLifecyclePolicyPreviewHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921StartLifecyclePolicyPreviewHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
