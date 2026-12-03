import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
        'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
      }),
    ),
    sValidator('json', CreateGiftCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/_search',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
        'rest-range': z.string().default('giftcard=0-49').exactOptional(),
      }),
    ),
    sValidator('json', GetGiftCardusingJSONRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID',
    sValidator('param', z.object({ giftCardID: z.string().default('2') })),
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
    '/giftcards/:giftCardID/transactions',
    sValidator('param', z.object({ giftCardID: z.string().default('2') })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/:giftCardID/transactions',
    sValidator('param', z.object({ giftCardID: z.string().default('7') })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', CreateGiftCardTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID',
    sValidator(
      'param',
      z.object({
        giftCardID: z.string().default('6'),
        transactionID: z.string().default('b47690'),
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
    '/giftcards/:giftCardID/transactions/:transactionID/authorization',
    sValidator(
      'param',
      z.object({
        giftCardID: z.string().default('6'),
        transactionID: z.string().default('b47690'),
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
    '/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    sValidator(
      'param',
      z.object({
        giftCardID: z.string().default('6'),
        transactionID: z.string().default('b47690'),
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
  .post(
    '/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    sValidator(
      'param',
      z.object({
        giftCardID: z.string().default('6'),
        transactionID: z.string().default('b476900c'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', CancelGiftCardTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/settlements',
    sValidator(
      'param',
      z.object({
        giftCardID: z.string().default('7'),
        transactionID: z.string().default('b47690'),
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
  .post(
    '/giftcards/:giftCardID/transactions/:transactionID/settlements',
    sValidator(
      'param',
      z.object({
        giftCardID: z.string().default('6'),
        transactionID: z.string().default('b47690'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', SettleGiftCardTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
