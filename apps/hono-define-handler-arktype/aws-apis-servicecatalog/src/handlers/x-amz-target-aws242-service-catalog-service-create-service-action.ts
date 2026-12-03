import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceCreateServiceActionHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceCreateServiceActionHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction',
  postXAmzTargetAWS242ServiceCatalogServiceCreateServiceActionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
