import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
  .post(
    '/item/activity/list',
    sValidator('json', Schema.toStandardSchemaV1(ItemActivityListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/application/list',
    sValidator('json', Schema.toStandardSchemaV1(ItemApplicationListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/application/unlink',
    sValidator('json', Schema.toStandardSchemaV1(ItemApplicationUnlinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/application/scopes/update',
    sValidator('json', Schema.toStandardSchemaV1(ItemApplicationScopesUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/item/get', sValidator('json', Schema.toStandardSchemaV1(ItemGetRequestSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/item/remove',
    sValidator('json', Schema.toStandardSchemaV1(ItemRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/products/terminate',
    sValidator('json', Schema.toStandardSchemaV1(ItemProductsTerminateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/webhook/update',
    sValidator('json', Schema.toStandardSchemaV1(ItemWebhookUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/access_token/invalidate',
    sValidator('json', Schema.toStandardSchemaV1(ItemAccessTokenInvalidateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/public_token/exchange',
    sValidator('json', Schema.toStandardSchemaV1(ItemPublicTokenExchangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/public_token/create',
    sValidator('json', Schema.toStandardSchemaV1(ItemPublicTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/import',
    sValidator('json', Schema.toStandardSchemaV1(ItemImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
