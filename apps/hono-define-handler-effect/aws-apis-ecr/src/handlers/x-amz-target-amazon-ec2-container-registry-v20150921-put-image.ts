import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921PutImageHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImage',
  postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
