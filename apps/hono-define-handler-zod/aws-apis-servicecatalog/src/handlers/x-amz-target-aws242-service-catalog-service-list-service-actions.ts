import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListServiceActionsHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListServiceActionsHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions',
  postXAmzTargetAWS242ServiceCatalogServiceListServiceActionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
