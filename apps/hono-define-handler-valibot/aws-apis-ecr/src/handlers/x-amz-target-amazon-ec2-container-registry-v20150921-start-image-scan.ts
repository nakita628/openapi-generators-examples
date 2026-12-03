import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScanHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921StartImageScanHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartImageScan',
  postXAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScanHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
