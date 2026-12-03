import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921CreateRepositoryHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921CreateRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreateRepository',
  postXAmzTargetAmazonEC2ContainerRegistryV20150921CreateRepositoryHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
