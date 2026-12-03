import { Hono } from 'hono'
import { postXAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSetHandler } from '../routes'

export const xAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSetHandler = new Hono().post(
  '/#X-Amz-Target=MarketplaceCommerceAnalytics20150701.GenerateDataSet',
  postXAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
