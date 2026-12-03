import { Hono } from 'hono'
import {
  getTokensTokenHandler,
  deleteTokensTokenHandler,
  getTokensTokenMemberHandler,
  getTokensTokenMemberFieldHandler,
  getTokensTokenWebhooksHandler,
  putTokensTokenWebhooksHandler,
  postTokensTokenWebhooksHandler,
  getTokensTokenWebhooksIdWebhookHandler,
  deleteTokensTokenWebhooksIdWebhookHandler,
  getTokensTokenFieldHandler,
} from '../routes'

export const tokensHandler = new Hono()
  .get(
    '/tokens/:token',
    getTokensTokenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tokens/:token',
    deleteTokensTokenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tokens/:token/member',
    getTokensTokenMemberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tokens/:token/member/:field',
    getTokensTokenMemberFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tokens/:token/webhooks',
    getTokensTokenWebhooksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tokens/:token/webhooks',
    putTokensTokenWebhooksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tokens/:token/webhooks',
    postTokensTokenWebhooksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tokens/:token/webhooks/:idWebhook',
    getTokensTokenWebhooksIdWebhookHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tokens/:token/webhooks/:idWebhook',
    deleteTokensTokenWebhooksIdWebhookHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tokens/:token/:field',
    getTokensTokenFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
