import { Hono } from 'hono'
import { catalogsHandler, principalRolesHandler, principalsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', catalogsHandler)
  .route('/', principalRolesHandler)
  .route('/', principalsHandler)

export default app
