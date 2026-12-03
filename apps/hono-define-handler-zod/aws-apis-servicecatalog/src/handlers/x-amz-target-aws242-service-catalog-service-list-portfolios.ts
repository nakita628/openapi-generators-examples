import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListPortfoliosHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListPortfoliosHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios',
  postXAmzTargetAWS242ServiceCatalogServiceListPortfoliosHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
