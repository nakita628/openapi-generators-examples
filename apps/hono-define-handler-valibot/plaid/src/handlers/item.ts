import { Hono } from 'hono'
import {
  postItemActivityListHandler,
  postItemApplicationListHandler,
  postItemApplicationUnlinkHandler,
  postItemApplicationScopesUpdateHandler,
  postItemGetHandler,
  postItemRemoveHandler,
  postItemProductsTerminateHandler,
  postItemWebhookUpdateHandler,
  postItemAccessTokenInvalidateHandler,
  postItemPublicTokenExchangeHandler,
  postItemPublicTokenCreateHandler,
  postItemImportHandler,
} from '../routes'

export const itemHandler = new Hono()
  .post(
    '/item/activity/list',
    postItemActivityListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item/application/list',
    postItemApplicationListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item/application/unlink',
    postItemApplicationUnlinkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item/application/scopes/update',
    postItemApplicationScopesUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item/get',
    postItemGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item/remove',
    postItemRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item/products/terminate',
    postItemProductsTerminateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item/webhook/update',
    postItemWebhookUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item/access_token/invalidate',
    postItemAccessTokenInvalidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item/public_token/exchange',
    postItemPublicTokenExchangeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item/public_token/create',
    postItemPublicTokenCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item/import',
    postItemImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
