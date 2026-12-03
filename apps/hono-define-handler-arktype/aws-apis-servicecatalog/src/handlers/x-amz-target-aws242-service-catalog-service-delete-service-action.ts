import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDeleteServiceActionHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDeleteServiceActionHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction',
  postXAmzTargetAWS242ServiceCatalogServiceDeleteServiceActionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
