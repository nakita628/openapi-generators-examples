import { Hono } from 'hono'
import {
  customerServiceMetricHandler,
  sellerStandardsProfileHandler,
  trafficReportHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', customerServiceMetricHandler)
  .route('/', sellerStandardsProfileHandler)
  .route('/', trafficReportHandler)

export default app
