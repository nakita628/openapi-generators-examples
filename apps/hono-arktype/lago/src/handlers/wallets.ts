import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  WalletUpdateInputSchema,
  WalletMetadataResponseSchema,
  WalletCreateInputSchema,
} from '../components'

export const walletsHandler = new Hono()
  .get(
    '/wallets',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': 'string',
        'external_customer_id?': 'string',
        'billing_entity_codes[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/wallets', sValidator('json', WalletCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/wallets/:lago_id', sValidator('param', type({ lago_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/wallets/:lago_id',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    sValidator('json', WalletUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/wallets/:lago_id', sValidator('param', type({ lago_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/wallets/:lago_id/metadata',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    sValidator('json', WalletMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wallets/:lago_id/metadata',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/wallets/:lago_id/metadata',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    sValidator('json', WalletMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wallets/:lago_id/metadata/:key',
    sValidator('param', type({ lago_id: 'string.uuid', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wallets/:lago_id/wallet_transactions',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': 'string',
        'transaction_status?': 'string',
        'transaction_type?': 'string',
        'metadata[key]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
