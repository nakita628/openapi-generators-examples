import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  ItemApplicationUnlinkRequestSchema,
  ItemApplicationScopesUpdateRequestSchema,
  ItemApplicationListRequestSchema,
  ItemActivityListRequestSchema,
  ItemGetRequestSchema,
  ItemRemoveRequestSchema,
  ItemWebhookUpdateRequestSchema,
  ItemAccessTokenInvalidateRequestSchema,
  ItemPublicTokenExchangeRequestSchema,
  ItemPublicTokenCreateRequestSchema,
  ItemImportRequestSchema,
  ItemProductsTerminateRequestSchema,
} from '../components'

export const itemHandler = new Hono()
  .post('/item/activity/list', sValidator('json', ItemActivityListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/item/application/list', sValidator('json', ItemApplicationListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/item/application/unlink',
    sValidator('json', ItemApplicationUnlinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/application/scopes/update',
    sValidator('json', ItemApplicationScopesUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/item/get', sValidator('json', ItemGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/item/remove', sValidator('json', ItemRemoveRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/item/products/terminate',
    sValidator('json', ItemProductsTerminateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/item/webhook/update', sValidator('json', ItemWebhookUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/item/access_token/invalidate',
    sValidator('json', ItemAccessTokenInvalidateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/public_token/exchange',
    sValidator('json', ItemPublicTokenExchangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/public_token/create',
    sValidator('json', ItemPublicTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/item/import', sValidator('json', ItemImportRequestSchema), (c) => { throw new Error('Not implemented') })
