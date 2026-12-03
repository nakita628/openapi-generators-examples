import { Hono } from 'hono'
import {
  getWellKnownMercureHandler,
  postWellKnownMercureHandler,
  getWellKnownMercureSubscriptionsHandler,
  getWellKnownMercureSubscriptionsTopicHandler,
  getWellKnownMercureSubscriptionsTopicSubscriberHandler,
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
    '/.well-known/mercure/subscriptions',
    getWellKnownMercureSubscriptionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/.well-known/mercure/subscriptions/:topic',
    getWellKnownMercureSubscriptionsTopicHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/.well-known/mercure/subscriptions/:topic/:subscriber',
    getWellKnownMercureSubscriptionsTopicSubscriberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
