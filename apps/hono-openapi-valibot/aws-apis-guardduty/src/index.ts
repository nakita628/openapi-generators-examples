import { Hono } from 'hono'
import { adminHandler, detectorHandler, invitationHandler, tagsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', adminHandler)
  .route('/', detectorHandler)
  .route('/', invitationHandler)
  .route('/', tagsHandler)

export default app
