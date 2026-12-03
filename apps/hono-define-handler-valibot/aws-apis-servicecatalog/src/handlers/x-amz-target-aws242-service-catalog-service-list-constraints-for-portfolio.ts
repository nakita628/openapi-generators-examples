import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolioHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListConstraintsForPortfolioHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio',
    postXAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolioHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
