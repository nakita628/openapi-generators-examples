import { Hono } from 'hono'
import {
  canariesHandler,
  canaryHandler,
  groupHandler,
  groupsHandler,
  resourceHandler,
  runtimeVersionsHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', canariesHandler)
  .route('/', canaryHandler)
  .route('/', groupHandler)
  .route('/', groupsHandler)
  .route('/', resourceHandler)
  .route('/', runtimeVersionsHandler)
  .route('/', tagsHandler)

export default app
