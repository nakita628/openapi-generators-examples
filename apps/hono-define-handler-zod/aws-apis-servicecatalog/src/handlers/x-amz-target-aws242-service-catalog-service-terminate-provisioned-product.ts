import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProductHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceTerminateProvisionedProductHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct',
    postXAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProductHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
