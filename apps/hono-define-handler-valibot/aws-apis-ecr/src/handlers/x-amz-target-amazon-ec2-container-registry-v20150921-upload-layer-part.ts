import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPartHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921UploadLayerPartHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UploadLayerPart',
  postXAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPartHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
