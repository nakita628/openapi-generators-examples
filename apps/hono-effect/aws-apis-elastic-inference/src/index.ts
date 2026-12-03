import { Hono } from 'hono'
import {
  describeAcceleratorOfferingsHandler,
  describeAcceleratorTypesHandler,
  describeAcceleratorsHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', describeAcceleratorOfferingsHandler)
  .route('/', describeAcceleratorTypesHandler)
  .route('/', describeAcceleratorsHandler)
  .route('/', tagsHandler)

export default app
