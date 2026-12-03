import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfigurationHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921PutImageScanningConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
