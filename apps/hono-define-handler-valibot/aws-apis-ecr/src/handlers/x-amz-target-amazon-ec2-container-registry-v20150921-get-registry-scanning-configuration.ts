import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfigurationHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921GetRegistryScanningConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
