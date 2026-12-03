import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResourceHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListBudgetsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource',
  postXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResourceHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
