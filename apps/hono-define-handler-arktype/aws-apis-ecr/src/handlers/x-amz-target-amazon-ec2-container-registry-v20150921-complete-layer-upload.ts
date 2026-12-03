import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUploadHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921CompleteLayerUploadHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUploadHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
