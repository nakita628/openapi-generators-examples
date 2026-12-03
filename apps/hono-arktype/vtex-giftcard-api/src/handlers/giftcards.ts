import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'content-type': 'string',
        accept: 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      }),
    ),
    sValidator('json', CreateGiftCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/_search',
    sValidator(
      'header',
      type({ accept: 'string', 'content-type': 'string', 'rest-range?': 'string' }),
    ),
    sValidator('json', GetGiftCardusingJSONRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID',
    sValidator('param', type({ giftCardID: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions',
    sValidator('param', type({ giftCardID: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/:giftCardID/transactions',
    sValidator('param', type({ giftCardID: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', CreateGiftCardTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID',
    sValidator('param', type({ giftCardID: 'string', transactionID: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/authorization',
    sValidator('param', type({ giftCardID: 'string', transactionID: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    sValidator('param', type({ giftCardID: 'string', transactionID: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    sValidator('param', type({ giftCardID: 'string', transactionID: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', CancelGiftCardTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/settlements',
    sValidator('param', type({ giftCardID: 'string', transactionID: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/:giftCardID/transactions/:transactionID/settlements',
    sValidator('param', type({ giftCardID: 'string', transactionID: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', SettleGiftCardTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
