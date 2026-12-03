import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioSharesHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListAcceptedPortfolioSharesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares',
    postXAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioSharesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
