import { Hono } from 'hono'
import {
  assignTerminalsHandler,
  findTerminalHandler,
  getStoresUnderAccountHandler,
  getTerminalDetailsHandler,
  getTerminalsUnderAccountHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', assignTerminalsHandler)
  .route('/', findTerminalHandler)
  .route('/', getStoresUnderAccountHandler)
  .route('/', getTerminalDetailsHandler)
  .route('/', getTerminalsUnderAccountHandler)

export default app
