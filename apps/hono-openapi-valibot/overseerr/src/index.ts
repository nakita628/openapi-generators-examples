import { Hono } from 'hono'
import {
  authHandler,
  backdropsHandler,
  collectionHandler,
  discoverHandler,
  genresHandler,
  issueHandler,
  issueCommentHandler,
  keywordHandler,
  languagesHandler,
  mediaHandler,
  movieHandler,
  networkHandler,
  personHandler,
  regionsHandler,
  requestHandler,
  searchHandler,
  serviceHandler,
  settingsHandler,
  statusHandler,
  studioHandler,
  tvHandler,
  userHandler,
  watchprovidersHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', authHandler)
  .route('/', backdropsHandler)
  .route('/', collectionHandler)
  .route('/', discoverHandler)
  .route('/', genresHandler)
  .route('/', issueHandler)
  .route('/', issueCommentHandler)
  .route('/', keywordHandler)
  .route('/', languagesHandler)
  .route('/', mediaHandler)
  .route('/', movieHandler)
  .route('/', networkHandler)
  .route('/', personHandler)
  .route('/', regionsHandler)
  .route('/', requestHandler)
  .route('/', searchHandler)
  .route('/', serviceHandler)
  .route('/', settingsHandler)
  .route('/', statusHandler)
  .route('/', studioHandler)
  .route('/', tvHandler)
  .route('/', userHandler)
  .route('/', watchprovidersHandler)

export default app
