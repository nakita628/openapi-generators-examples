import { Hono } from 'hono'
import { appidAppIdHandler, configHandler, recipeHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', appidAppIdHandler)
  .route('/', configHandler)
  .route('/', recipeHandler)

export default app
