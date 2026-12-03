import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceScanProvisionedProductsHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceScanProvisionedProductsHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts',
  postXAmzTargetAWS242ServiceCatalogServiceScanProvisionedProductsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
