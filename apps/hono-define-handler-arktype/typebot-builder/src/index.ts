import { Hono } from 'hono'
import {
  blockTypeHandler,
  credentialsHandler,
  emailsHandler,
  mockHandler,
  resendHandler,
  s3Handler,
  stripeHandler,
  typebotsHandler,
  v1Handler,
  v3Handler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', credentialsHandler)
  .route('/', emailsHandler)
  .route('/', mockHandler)
  .route('/', resendHandler)
  .route('/', s3Handler)
  .route('/', stripeHandler)
  .route('/', typebotsHandler)
  .route('/', v1Handler)
  .route('/', v3Handler)
  .route('/', blockTypeHandler)

export default app
