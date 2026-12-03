import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatusHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDescribePortfolioShareStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus',
    postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
