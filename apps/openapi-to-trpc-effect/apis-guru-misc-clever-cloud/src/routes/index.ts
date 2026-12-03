import { initTRPC } from '@trpc/server'
import { openapiRouter } from './openapi'
import { applicationRouter } from './application'
import { authorizeRouter } from './authorize'
import { eventsRouter } from './events'
import { githubRouter } from './github'
import { logsSocketRouter } from './logs-socket'
import { logsRouter } from './logs'
import { newsfeedsRouter } from './newsfeeds'
import { notificationsRouter } from './notifications'
import { oauthRouter } from './oauth'
import { openapiTypeRouter } from './openapi-type'
import { organisationsRouter } from './organisations'
import { passwordForgottenRouter } from './password-forgotten'
import { paymentsRouter } from './payments'
import { productsRouter } from './products'
import { selfRouter } from './self'
import { summaryRouter } from './summary'
import { usersRouter } from './users'
import { v2Router } from './v2'
import { v3Router } from './v3'
import { v4Router } from './v4'
import { vendorRouter } from './vendor'

const t = initTRPC.create()

export const appRouter = t.router({
  openapi: openapiRouter,
  application: applicationRouter,
  authorize: authorizeRouter,
  events: eventsRouter,
  github: githubRouter,
  logsSocket: logsSocketRouter,
  logs: logsRouter,
  newsfeeds: newsfeedsRouter,
  notifications: notificationsRouter,
  oauth: oauthRouter,
  openapiType: openapiTypeRouter,
  organisations: organisationsRouter,
  passwordForgotten: passwordForgottenRouter,
  payments: paymentsRouter,
  products: productsRouter,
  self: selfRouter,
  summary: summaryRouter,
  users: usersRouter,
  v2: v2Router,
  v3: v3Router,
  v4: v4Router,
  vendor: vendorRouter,
})
