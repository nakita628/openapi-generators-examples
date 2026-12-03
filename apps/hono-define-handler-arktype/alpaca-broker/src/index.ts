import { Hono } from 'hono'
import { v1Handler, v1betaHandler, v1beta1Handler, v2Handler, v2beta1Handler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', v1Handler)
  .route('/', v1betaHandler)
  .route('/', v1beta1Handler)
  .route('/', v2Handler)
  .route('/', v2beta1Handler)

export default app
