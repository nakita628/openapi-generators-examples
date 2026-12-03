import { Hono } from 'hono'
import {
  cacheHandler,
  catalogHandler,
  fontHandler,
  healthHandler,
  ogcHandler,
  sdfSpriteHandler,
  sourceIdsHandler,
  spriteHandler,
  styleHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', cacheHandler)
  .route('/', catalogHandler)
  .route('/', fontHandler)
  .route('/', healthHandler)
  .route('/', ogcHandler)
  .route('/', sdfSpriteHandler)
  .route('/', spriteHandler)
  .route('/', styleHandler)
  .route('/', sourceIdsHandler)

export default app
