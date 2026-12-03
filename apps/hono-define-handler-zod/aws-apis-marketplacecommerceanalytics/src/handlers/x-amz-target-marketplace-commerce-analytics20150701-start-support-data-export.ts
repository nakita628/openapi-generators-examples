import { Hono } from 'hono'
import { postXAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportHandler } from '../routes'

export const xAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportHandler =
  new Hono().post(
    '/#X-Amz-Target=MarketplaceCommerceAnalytics20150701.StartSupportDataExport',
    postXAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
