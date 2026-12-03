import { Hono } from 'hono'
import {
  archiveHandler,
  areaHandler,
  clutterHandler,
  interferenceHandler,
  meshHandler,
  networkHandler,
  pathHandler,
  pointsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', archiveHandler)
  .route('/', areaHandler)
  .route('/', clutterHandler)
  .route('/', interferenceHandler)
  .route('/', meshHandler)
  .route('/', networkHandler)
  .route('/', pathHandler)
  .route('/', pointsHandler)

export default app
