import { Hono } from 'hono'
import { userHandler, workspaceSlugHandler, workspacesHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', userHandler)
  .route('/', workspacesHandler)
  .route('/', workspaceSlugHandler)

export default app
