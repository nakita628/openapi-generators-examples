import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        accept: 'string',
        'content-type': 'string',
        'rest-range?': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/giftcardproviders/:giftCardProviderID',
    sValidator('param', type({ giftCardProviderID: 'string' })),
    sValidator(
      'header',
      type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      }),
    ),
    sValidator('json', CreateUpdateGiftCardProviderbyIDRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/giftcardproviders/:giftCardProviderID',
    sValidator('param', type({ giftCardProviderID: 'string' })),
    sValidator(
      'header',
      type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards',
    sValidator('param', type({ giftCardProviderID: 'string' })),
    sValidator(
      'header',
      type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      }),
    ),
    sValidator('json', CreateGiftCardinGiftCardProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/_search',
    sValidator('param', type({ giftCardProviderID: 'string' })),
    sValidator(
      'header',
      type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
        'rest-range': 'string',
      }),
    ),
    sValidator('json', GetGiftCardfromGiftCardProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID',
    sValidator('param', type({ giftCardProviderID: 'string', giftCardID: 'string' })),
    sValidator(
      'header',
      type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions',
    sValidator('param', type({ giftCardProviderID: 'string', giftCardID: 'string' })),
    sValidator(
      'header',
      type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions',
    sValidator('param', type({ giftCardProviderID: 'string', giftCardID: 'string' })),
    sValidator(
      'header',
      type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      }),
    ),
    sValidator('json', CreateGiftCardTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/cancellations',
    sValidator(
      'param',
      type({ giftCardProviderID: 'string', giftCardID: 'string', tId: 'string' }),
    ),
    sValidator(
      'header',
      type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/cancellations',
    sValidator(
      'param',
      type({ giftCardProviderID: 'string', giftCardID: 'string', tId: 'string' }),
    ),
    sValidator(
      'header',
      type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      }),
    ),
    sValidator('json', CreateGiftCardCancellationTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/settlements',
    sValidator(
      'param',
      type({ giftCardProviderID: 'string', giftCardID: 'string', tId: 'string' }),
    ),
    sValidator(
      'header',
      type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/settlements',
    sValidator(
      'param',
      type({ giftCardProviderID: 'string', giftCardID: 'string', tId: 'string' }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID',
    sValidator(
      'param',
      type({ giftCardProviderID: 'string', giftCardID: 'string', transactionID: 'string' }),
    ),
    sValidator(
      'header',
      type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID/authorization',
    sValidator(
      'param',
      type({ giftCardProviderID: 'string', giftCardID: 'string', transactionID: 'string' }),
    ),
    sValidator(
      'header',
      type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderId',
    sValidator('param', type({ giftCardProviderId: 'string' })),
    sValidator(
      'header',
      type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
