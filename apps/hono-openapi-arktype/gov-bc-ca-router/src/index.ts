import { Hono } from 'hono'
import {
  directionsOutputFormatHandler,
  distanceHandler,
  distanceOutputFormatHandler,
  optimalDirectionsOutputFormatHandler,
  optimalRouteOutputFormatHandler,
  routeOutputFormatHandler,
  truckHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', distanceHandler)
  .route('/', truckHandler)
  .route('/', directionsOutputFormatHandler)
  .route('/', distanceOutputFormatHandler)
  .route('/', optimalDirectionsOutputFormatHandler)
  .route('/', optimalRouteOutputFormatHandler)
  .route('/', routeOutputFormatHandler)

export default app
