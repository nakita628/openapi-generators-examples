import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDescribeProvisionedProductHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct',
    postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
