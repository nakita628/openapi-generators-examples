import { Hono } from 'hono'
import {
  getTokensTokenHandler,
  getTokensTokenMemberHandler,
  getTokensTokenWebhooksHandler,
  postTokensTokenWebhooksHandler,
  getTokensTokenWebhooksIdWebhookHandler,
  putTokensTokenWebhooksIdWebhookHandler,
  deleteTokensTokenWebhooksIdWebhookHandler,
  deleteTokensTokenIndexHandler,
} from '../routes'

export const tokensHandler = new Hono()
  .get(
    '/tokens/:token',
    getTokensTokenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tokens/:token/member',
    getTokensTokenMemberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tokens/:token/webhooks',
    getTokensTokenWebhooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tokens/:token/webhooks',
    postTokensTokenWebhooksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tokens/:token/webhooks/:idWebhook',
    getTokensTokenWebhooksIdWebhookHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tokens/:token/webhooks/:idWebhook',
    putTokensTokenWebhooksIdWebhookHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tokens/:token/webhooks/:idWebhook',
    deleteTokensTokenWebhooksIdWebhookHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tokens/:token/',
    deleteTokensTokenIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
