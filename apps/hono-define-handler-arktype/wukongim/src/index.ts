import { Hono } from 'hono'
import {
  channelHandler,
  connHandler,
  connzHandler,
  conversationHandler,
  conversationsHandler,
  docsHandler,
  healthHandler,
  managerHandler,
  messageHandler,
  messagesHandler,
  migrateHandler,
  routeHandler,
  tagHandler,
  tagsHandler,
  tmpchannelHandler,
  userHandler,
  varzHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', channelHandler)
  .route('/', connHandler)
  .route('/', connzHandler)
  .route('/', conversationHandler)
  .route('/', conversationsHandler)
  .route('/', docsHandler)
  .route('/', healthHandler)
  .route('/', managerHandler)
  .route('/', messageHandler)
  .route('/', messagesHandler)
  .route('/', migrateHandler)
  .route('/', routeHandler)
  .route('/', tagHandler)
  .route('/', tagsHandler)
  .route('/', tmpchannelHandler)
  .route('/', userHandler)
  .route('/', varzHandler)

export default app
