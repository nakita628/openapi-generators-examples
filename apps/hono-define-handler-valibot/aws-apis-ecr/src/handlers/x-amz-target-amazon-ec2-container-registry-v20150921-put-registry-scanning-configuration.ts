import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfigurationHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921PutRegistryScanningConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
