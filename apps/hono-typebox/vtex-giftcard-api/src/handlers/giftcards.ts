import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'x-vtex-api-appkey': Type.Optional(Type.String({ default: '{{X-VTEX-API-AppKey}}' })),
        'x-vtex-api-apptoken': Type.Optional(Type.String({ default: '{{X-VTEX-API-AppToken}}' })),
      }),
    ),
    tbValidator('json', CreateGiftCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/_search',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        'rest-range': Type.Optional(Type.String({ default: 'giftcard=0-49' })),
      }),
    ),
    tbValidator('json', GetGiftCardusingJSONRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID',
    tbValidator('param', Type.Object({ giftCardID: Type.Optional(Type.String({ default: '2' })) })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions',
    tbValidator('param', Type.Object({ giftCardID: Type.Optional(Type.String({ default: '2' })) })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/:giftCardID/transactions',
    tbValidator('param', Type.Object({ giftCardID: Type.Optional(Type.String({ default: '7' })) })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', CreateGiftCardTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID',
    tbValidator(
      'param',
      Type.Object({
        giftCardID: Type.Optional(Type.String({ default: '6' })),
        transactionID: Type.Optional(Type.String({ default: 'b47690' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/authorization',
    tbValidator(
      'param',
      Type.Object({
        giftCardID: Type.Optional(Type.String({ default: '6' })),
        transactionID: Type.Optional(Type.String({ default: 'b47690' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    tbValidator(
      'param',
      Type.Object({
        giftCardID: Type.Optional(Type.String({ default: '6' })),
        transactionID: Type.Optional(Type.String({ default: 'b47690' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    tbValidator(
      'param',
      Type.Object({
        giftCardID: Type.Optional(Type.String({ default: '6' })),
        transactionID: Type.Optional(Type.String({ default: 'b476900c' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', CancelGiftCardTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/settlements',
    tbValidator(
      'param',
      Type.Object({
        giftCardID: Type.Optional(Type.String({ default: '7' })),
        transactionID: Type.Optional(Type.String({ default: 'b47690' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/:giftCardID/transactions/:transactionID/settlements',
    tbValidator(
      'param',
      Type.Object({
        giftCardID: Type.Optional(Type.String({ default: '6' })),
        transactionID: Type.Optional(Type.String({ default: 'b47690' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', SettleGiftCardTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
