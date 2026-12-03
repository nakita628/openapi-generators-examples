import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProductsHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceSearchProvisionedProductsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts',
    postXAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProductsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
