import { Hono } from 'hono'
import { authHandler, patientHandler, patientmanagementHandler, userHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', authHandler)
  .route('/', patientHandler)
  .route('/', patientmanagementHandler)
  .route('/', userHandler)

export default app
