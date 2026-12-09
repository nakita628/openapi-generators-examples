import { Hono } from 'hono'
import {
  getWellKnownMercureHandler,
  postWellKnownMercureHandler,
  getWellKnownOauthProtectedResourceWellKnownMercureHandler,
  getWellKnownMercureSubscriptionsHandler,
  getWellKnownMercureSubscriptionsMatchTypeMatchHandler,
  getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberHandler,
} from '../routes'

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/mercure',
    getWellKnownMercureHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/.well-known/mercure',
    postWellKnownMercureHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/.well-known/oauth-protected-resource/.well-known/mercure',
    getWellKnownOauthProtectedResourceWellKnownMercureHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/.well-known/mercure/subscriptions',
    getWellKnownMercureSubscriptionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/.well-known/mercure/subscriptions/:match_type/:match',
    getWellKnownMercureSubscriptionsMatchTypeMatchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/.well-known/mercure/subscriptions/:match_type/:match/:subscriber',
    getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
