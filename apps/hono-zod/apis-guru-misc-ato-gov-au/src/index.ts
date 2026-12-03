import { Hono } from 'hono'
import {
  businessNamesHandler,
  classificationsHandler,
  individualsHandler,
  licensesHandler,
  organisationsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', businessNamesHandler)
  .route('/', classificationsHandler)
  .route('/', individualsHandler)
  .route('/', licensesHandler)
  .route('/', organisationsHandler)

export default app
