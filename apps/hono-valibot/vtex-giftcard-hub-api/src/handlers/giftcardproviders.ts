import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateGiftCardCancellationTransactionRequestSchema,
  CreateGiftCardTransactionRequestSchema,
  CreateGiftCardinGiftCardProviderRequestSchema,
  CreateUpdateGiftCardProviderbyIDRequestSchema,
  GetGiftCardfromGiftCardProviderRequestSchema,
} from '../components'

export const giftcardprovidersHandler = new Hono()
  .get(
    '/giftcardproviders',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
        'rest-range': v.optional(v.string(), 'resources=0-49'),
        'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/giftcardproviders/:giftCardProviderID',
    sValidator(
      'param',
      v.object({ giftCardProviderID: v.optional(v.string(), 'insert identifier here') }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
        'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
      }),
    ),
    sValidator('json', CreateUpdateGiftCardProviderbyIDRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/giftcardproviders/:giftCardProviderID',
    sValidator(
      'param',
      v.object({ giftCardProviderID: v.optional(v.string(), 'insert identifier here') }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
        'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards',
    sValidator(
      'param',
      v.object({ giftCardProviderID: v.optional(v.string(), 'insert identifier here') }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
        'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
      }),
    ),
    sValidator('json', CreateGiftCardinGiftCardProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/_search',
    sValidator(
      'param',
      v.object({ giftCardProviderID: v.optional(v.string(), 'insert example here') }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
        'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
        'rest-range': v.optional(v.string(), 'resources=0-49'),
      }),
    ),
    sValidator('json', GetGiftCardfromGiftCardProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID',
    sValidator(
      'param',
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
        'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions',
    sValidator(
      'param',
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
        'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions',
    sValidator(
      'param',
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
        'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
      }),
    ),
    sValidator('json', CreateGiftCardTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/cancellations',
    sValidator(
      'param',
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
        tId: v.optional(v.string(), 'b47690'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
        'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/cancellations',
    sValidator(
      'param',
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
        tId: v.optional(v.string(), 'b47690'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
        'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
      }),
    ),
    sValidator('json', CreateGiftCardCancellationTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/settlements',
    sValidator(
      'param',
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
        tId: v.optional(v.string(), 'b47690'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
        'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/settlements',
    sValidator(
      'param',
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
        tId: v.optional(v.string(), 'b47690'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID',
    sValidator(
      'param',
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b47690'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
        'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID/authorization',
    sValidator(
      'param',
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b47690'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
        'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderId',
    sValidator(
      'param',
      v.object({ giftCardProviderId: v.optional(v.string(), 'insert identifier here') }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
        'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
