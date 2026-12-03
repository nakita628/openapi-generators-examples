import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  ItemAccessTokenInvalidateRequestSchema,
  ItemActivityListRequestSchema,
  ItemApplicationListRequestSchema,
  ItemApplicationScopesUpdateRequestSchema,
  ItemGetRequestSchema,
  ItemImportRequestSchema,
  ItemPublicTokenCreateRequestSchema,
  ItemPublicTokenExchangeRequestSchema,
  ItemRemoveRequestSchema,
  ItemWebhookUpdateRequestSchema,
} from '../components'

export const itemHandler = new Hono()
  .post(
    '/item/access_token/invalidate',
    tbValidator('json', ItemAccessTokenInvalidateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/item/activity/list', tbValidator('json', ItemActivityListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/item/application/list', tbValidator('json', ItemApplicationListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/item/application/scopes/update',
    tbValidator('json', ItemApplicationScopesUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/item/get', tbValidator('json', ItemGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/item/import', tbValidator('json', ItemImportRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/item/public_token/create',
    tbValidator('json', ItemPublicTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/public_token/exchange',
    tbValidator('json', ItemPublicTokenExchangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/item/remove', tbValidator('json', ItemRemoveRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/item/webhook/update', tbValidator('json', ItemWebhookUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
