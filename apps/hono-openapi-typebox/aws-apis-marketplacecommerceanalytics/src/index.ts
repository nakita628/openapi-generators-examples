import { Hono } from 'hono'
import {
  xAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSetHandler,
  xAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', xAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSetHandler)
  .route('/', xAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportHandler)

export default app
