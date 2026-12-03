import { Hono } from 'hono'
import {
  adminHandler,
  authHandler,
  chatHandler,
  configHandler,
  emojiHandler,
  federationHandler,
  followersHandler,
  integrationsHandler,
  metricsHandler,
  moderationHandler,
  notificationsHandler,
  pingHandler,
  remotefollowHandler,
  socialplatformsHandler,
  statusHandler,
  videoHandler,
  ypHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', adminHandler)
  .route('/', authHandler)
  .route('/', chatHandler)
  .route('/', configHandler)
  .route('/', emojiHandler)
  .route('/', federationHandler)
  .route('/', followersHandler)
  .route('/', integrationsHandler)
  .route('/', metricsHandler)
  .route('/', moderationHandler)
  .route('/', notificationsHandler)
  .route('/', pingHandler)
  .route('/', remotefollowHandler)
  .route('/', socialplatformsHandler)
  .route('/', statusHandler)
  .route('/', videoHandler)
  .route('/', ypHandler)

export default app
