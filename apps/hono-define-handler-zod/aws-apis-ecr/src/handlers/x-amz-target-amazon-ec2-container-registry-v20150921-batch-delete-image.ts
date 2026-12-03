import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImageHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921BatchDeleteImageHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage',
  postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImageHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
