import { Hono } from 'hono'
import {
  assetHandler,
  catalogueHandler,
  channelHandler,
  contributorHandler,
  featureHandler,
  featureTypeHandler,
  platformHandler,
  scheduleHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', assetHandler)
  .route('/', catalogueHandler)
  .route('/', channelHandler)
  .route('/', contributorHandler)
  .route('/', featureHandler)
  .route('/', featureTypeHandler)
  .route('/', platformHandler)
  .route('/', scheduleHandler)

export default app
