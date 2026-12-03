import { Hono } from 'hono'
import {
  antichessHandler,
  apiHandler,
  atomicHandler,
  bookmarkHandler,
  broadcastHandler,
  gameHandler,
  inboxHandler,
  lichessHandler,
  mastersHandler,
  oauthHandler,
  playerHandler,
  standardHandler,
  swissHandler,
  teamHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', antichessHandler)
  .route('/', apiHandler)
  .route('/', atomicHandler)
  .route('/', bookmarkHandler)
  .route('/', broadcastHandler)
  .route('/', gameHandler)
  .route('/', inboxHandler)
  .route('/', lichessHandler)
  .route('/', mastersHandler)
  .route('/', oauthHandler)
  .route('/', playerHandler)
  .route('/', standardHandler)
  .route('/', swissHandler)
  .route('/', teamHandler)

export default app
