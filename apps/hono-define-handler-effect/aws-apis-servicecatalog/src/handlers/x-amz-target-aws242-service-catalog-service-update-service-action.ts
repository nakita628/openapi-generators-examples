import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceUpdateServiceActionHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceUpdateServiceActionHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction',
  postXAmzTargetAWS242ServiceCatalogServiceUpdateServiceActionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
