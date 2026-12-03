import { Hono } from 'hono'
import {
  getWebhookSubscriptionsHandler,
  postWebhookSubscriptionsHandler,
  getWebhookSubscriptionsIdHandler,
  putWebhookSubscriptionsIdHandler,
  deleteWebhookSubscriptionsIdHandler,
  postWebhookSubscriptionsIdEnableHandler,
  postWebhookSubscriptionsIdPingHandler,
  getWebhookSubscriptionsOauthClientsHandler,
  postWebhookSubscriptionsOauthClientsHandler,
  getWebhookSubscriptionsOauthClientsIdHandler,
  putWebhookSubscriptionsOauthClientsIdHandler,
  deleteWebhookSubscriptionsOauthClientsIdHandler,
} from '../routes'

export const webhookSubscriptionsHandler = new Hono()
  .get(
    '/webhook_subscriptions',
    getWebhookSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_subscriptions',
    postWebhookSubscriptionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhook_subscriptions/:id',
    getWebhookSubscriptionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhook_subscriptions/:id',
    putWebhookSubscriptionsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhook_subscriptions/:id',
    deleteWebhookSubscriptionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_subscriptions/:id/enable',
    postWebhookSubscriptionsIdEnableHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_subscriptions/:id/ping',
    postWebhookSubscriptionsIdPingHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhook_subscriptions/oauth_clients',
    getWebhookSubscriptionsOauthClientsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_subscriptions/oauth_clients',
    postWebhookSubscriptionsOauthClientsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhook_subscriptions/oauth_clients/:id',
    getWebhookSubscriptionsOauthClientsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhook_subscriptions/oauth_clients/:id',
    putWebhookSubscriptionsOauthClientsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhook_subscriptions/oauth_clients/:id',
    deleteWebhookSubscriptionsOauthClientsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
