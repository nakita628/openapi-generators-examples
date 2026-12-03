import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
        'rest-range': z.string().default('resources=0-49').exactOptional(),
        'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/giftcardproviders/:giftCardProviderID',
    sValidator(
      'param',
      z.object({ giftCardProviderID: z.string().default('insert identifier here') }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
        'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
      }),
    ),
    sValidator('json', CreateUpdateGiftCardProviderbyIDRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/giftcardproviders/:giftCardProviderID',
    sValidator(
      'param',
      z.object({ giftCardProviderID: z.string().default('insert identifier here') }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
        'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards',
    sValidator(
      'param',
      z.object({ giftCardProviderID: z.string().default('insert identifier here') }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
        'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
      }),
    ),
    sValidator('json', CreateGiftCardinGiftCardProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/_search',
    sValidator(
      'param',
      z.object({ giftCardProviderID: z.string().default('insert example here') }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
        'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
        'rest-range': z.string().default('resources=0-49'),
      }),
    ),
    sValidator('json', GetGiftCardfromGiftCardProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID',
    sValidator(
      'param',
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
        'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions',
    sValidator(
      'param',
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
        'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions',
    sValidator(
      'param',
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
        'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
      }),
    ),
    sValidator('json', CreateGiftCardTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/cancellations',
    sValidator(
      'param',
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
        tId: z.string().default('b47690'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
        'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/cancellations',
    sValidator(
      'param',
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
        tId: z.string().default('b47690'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
        'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
      }),
    ),
    sValidator('json', CreateGiftCardCancellationTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/settlements',
    sValidator(
      'param',
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
        tId: z.string().default('b47690'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
        'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/settlements',
    sValidator(
      'param',
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
        tId: z.string().default('b47690'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID',
    sValidator(
      'param',
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
        transactionID: z.string().default('b47690'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
        'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID/authorization',
    sValidator(
      'param',
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
        transactionID: z.string().default('b47690'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
        'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderId',
    sValidator(
      'param',
      z.object({ giftCardProviderId: z.string().default('insert identifier here') }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
        'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
