import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioSharesHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDescribePortfolioSharesHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares',
  postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioSharesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
