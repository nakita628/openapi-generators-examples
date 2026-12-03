import { Hono } from 'hono'
import {
  assetsHandler,
  packagingConfigurationsHandler,
  packagingGroupsHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', assetsHandler)
  .route('/', packagingConfigurationsHandler)
  .route('/', packagingGroupsHandler)
  .route('/', tagsHandler)

export default app
