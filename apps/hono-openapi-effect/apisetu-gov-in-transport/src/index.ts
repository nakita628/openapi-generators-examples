import { Hono } from 'hono'
import { drvlcHandler, fitcerHandler, rvcerHandler, vhinscHandler, vhtaxHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', drvlcHandler)
  .route('/', fitcerHandler)
  .route('/', rvcerHandler)
  .route('/', vhinscHandler)
  .route('/', vhtaxHandler)

export default app
