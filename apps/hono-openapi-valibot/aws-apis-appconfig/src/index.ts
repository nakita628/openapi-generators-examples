import { Hono } from 'hono'
import {
  applicationsHandler,
  deployementstrategiesHandler,
  deploymentstrategiesHandler,
  extensionassociationsHandler,
  extensionsHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', applicationsHandler)
  .route('/', deployementstrategiesHandler)
  .route('/', deploymentstrategiesHandler)
  .route('/', extensionassociationsHandler)
  .route('/', extensionsHandler)
  .route('/', tagsHandler)

export default app
