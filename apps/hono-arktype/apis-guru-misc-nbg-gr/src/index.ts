import { Hono } from 'hono'
import {
  accountAccessConsentsHandler,
  accountsHandler,
  partyHandler,
  sandboxHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountAccessConsentsHandler)
  .route('/', accountsHandler)
  .route('/', partyHandler)
  .route('/', sandboxHandler)

export default app
