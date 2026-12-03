import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDescribePortfolioHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio',
  postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
