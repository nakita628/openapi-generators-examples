import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatusHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDescribeCopyProductStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus',
    postXAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
