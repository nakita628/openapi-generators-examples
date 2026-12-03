import { Hono } from 'hono'
import {
  detectHandler,
  frontendHandler,
  languagesHandler,
  suggestHandler,
  translateHandler,
  translateFileHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', detectHandler)
  .route('/', frontendHandler)
  .route('/', languagesHandler)
  .route('/', suggestHandler)
  .route('/', translateHandler)
  .route('/', translateFileHandler)

export default app
