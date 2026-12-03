import { Hono } from 'hono'
import {
  xCodeSamplesHandler,
  xExplorerEnabledHandler,
  xHeadersHandler,
  xMetricsEnabledHandler,
  xProxyEnabledHandler,
  xSamplesLanguagesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', xCodeSamplesHandler)
  .route('/', xExplorerEnabledHandler)
  .route('/', xHeadersHandler)
  .route('/', xMetricsEnabledHandler)
  .route('/', xProxyEnabledHandler)
  .route('/', xSamplesLanguagesHandler)

export default app
