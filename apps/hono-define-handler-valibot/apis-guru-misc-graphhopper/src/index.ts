import { Hono } from 'hono'
import {
  clusterHandler,
  geocodeHandler,
  isochroneHandler,
  matchHandler,
  matrixHandler,
  routeHandler,
  vrpHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', clusterHandler)
  .route('/', geocodeHandler)
  .route('/', isochroneHandler)
  .route('/', matchHandler)
  .route('/', matrixHandler)
  .route('/', routeHandler)
  .route('/', vrpHandler)

export default app
