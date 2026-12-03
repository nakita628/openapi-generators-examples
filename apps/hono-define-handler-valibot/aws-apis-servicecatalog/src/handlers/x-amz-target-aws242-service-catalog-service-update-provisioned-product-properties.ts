import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductPropertiesHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceUpdateProvisionedProductPropertiesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties',
    postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductPropertiesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
