import { Hono } from 'hono'
import {
  authHandler,
  capabilitiesHandler,
  openapiJsonHandler,
  openapiYamlHandler,
  serverHandler,
  tracksHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', authHandler)
  .route('/', capabilitiesHandler)
  .route('/', openapiJsonHandler)
  .route('/', openapiYamlHandler)
  .route('/', serverHandler)
  .route('/', tracksHandler)

export default app
