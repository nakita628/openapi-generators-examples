import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921ListImagesHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921ListImagesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListImages',
  postXAmzTargetAmazonEC2ContainerRegistryV20150921ListImagesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
