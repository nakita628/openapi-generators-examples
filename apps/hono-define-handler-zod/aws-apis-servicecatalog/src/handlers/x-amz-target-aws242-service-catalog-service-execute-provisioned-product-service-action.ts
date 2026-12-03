import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceActionHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceExecuteProvisionedProductServiceActionHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction',
    postXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceActionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
