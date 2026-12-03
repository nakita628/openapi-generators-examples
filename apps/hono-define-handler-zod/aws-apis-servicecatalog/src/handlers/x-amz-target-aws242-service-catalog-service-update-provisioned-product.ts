import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceUpdateProvisionedProductHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct',
  postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
