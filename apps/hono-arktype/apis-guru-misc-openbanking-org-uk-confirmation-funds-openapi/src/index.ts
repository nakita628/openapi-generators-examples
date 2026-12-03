import { Hono } from 'hono'
import { fundsConfirmationConsentsHandler, fundsConfirmationsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', fundsConfirmationConsentsHandler)
  .route('/', fundsConfirmationsHandler)

export default app
