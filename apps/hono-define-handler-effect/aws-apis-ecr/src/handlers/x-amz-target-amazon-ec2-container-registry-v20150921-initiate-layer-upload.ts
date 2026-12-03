import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUploadHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921InitiateLayerUploadHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUploadHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
