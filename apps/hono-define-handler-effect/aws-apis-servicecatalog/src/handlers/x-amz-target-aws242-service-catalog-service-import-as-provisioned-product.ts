import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProductHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceImportAsProvisionedProductHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct',
    postXAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProductHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
