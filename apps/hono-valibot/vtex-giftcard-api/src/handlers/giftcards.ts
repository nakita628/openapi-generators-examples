import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CancelGiftCardTransactionRequestSchema,
  CreateGiftCardRequestSchema,
  CreateGiftCardTransactionRequestSchema,
  GetGiftCardusingJSONRequestSchema,
  SettleGiftCardTransactionRequestSchema,
} from '../components'

export const giftcardsHandler = new Hono()
  .post(
    '/giftcards',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
        'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
      }),
    ),
    sValidator('json', CreateGiftCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/_search',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
        'rest-range': v.optional(v.string(), 'giftcard=0-49'),
      }),
    ),
    sValidator('json', GetGiftCardusingJSONRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID',
    sValidator('param', v.object({ giftCardID: v.optional(v.string(), '2') })),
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
    '/giftcards/:giftCardID/transactions',
    sValidator('param', v.object({ giftCardID: v.optional(v.string(), '2') })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/:giftCardID/transactions',
    sValidator('param', v.object({ giftCardID: v.optional(v.string(), '7') })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', CreateGiftCardTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID',
    sValidator(
      'param',
      v.object({
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b47690'),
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
    '/giftcards/:giftCardID/transactions/:transactionID/authorization',
    sValidator(
      'param',
      v.object({
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b47690'),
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
    '/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    sValidator(
      'param',
      v.object({
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b47690'),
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
  .post(
    '/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    sValidator(
      'param',
      v.object({
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b476900c'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', CancelGiftCardTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/settlements',
    sValidator(
      'param',
      v.object({
        giftCardID: v.optional(v.string(), '7'),
        transactionID: v.optional(v.string(), 'b47690'),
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
  .post(
    '/giftcards/:giftCardID/transactions/:transactionID/settlements',
    sValidator(
      'param',
      v.object({
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b47690'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SettleGiftCardTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
