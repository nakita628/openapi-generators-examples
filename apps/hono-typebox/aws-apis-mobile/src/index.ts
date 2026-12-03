import { Hono } from 'hono'
import {
  bundlesHandler,
  exportsHandler,
  projectProjectIdHandler,
  projectsHandler,
  updateProjectIdHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', bundlesHandler)
  .route('/', exportsHandler)
  .route('/', projectProjectIdHandler)
  .route('/', projectsHandler)
  .route('/', updateProjectIdHandler)

export default app
