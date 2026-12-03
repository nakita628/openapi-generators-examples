import { Hono } from 'hono'
import {
  xAmzTargetAmazonForecastRuntimeQueryForecastHandler,
  xAmzTargetAmazonForecastRuntimeQueryWhatIfForecastHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', xAmzTargetAmazonForecastRuntimeQueryForecastHandler)
  .route('/', xAmzTargetAmazonForecastRuntimeQueryWhatIfForecastHandler)

export default app
