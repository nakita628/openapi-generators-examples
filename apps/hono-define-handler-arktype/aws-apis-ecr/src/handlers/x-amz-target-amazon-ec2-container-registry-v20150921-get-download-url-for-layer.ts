import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayerHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921GetDownloadUrlForLayerHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayerHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
