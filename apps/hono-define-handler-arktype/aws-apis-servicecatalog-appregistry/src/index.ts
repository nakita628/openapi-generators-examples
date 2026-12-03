import { Hono } from 'hono'
import {
  applicationsHandler,
  attributeGroupsHandler,
  configurationHandler,
  syncHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', applicationsHandler)
  .route('/', attributeGroupsHandler)
  .route('/', configurationHandler)
  .route('/', syncHandler)
  .route('/', tagsHandler)

export default app
