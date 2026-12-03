import { Hono } from 'hono'
import { assetTypesHandler, assetsHandler, settingsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', assetTypesHandler)
  .route('/', assetsHandler)
  .route('/', settingsHandler)

export default app
