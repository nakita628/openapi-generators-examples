import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { WalletTransactionCreateInputSchema } from '../components'

export const walletTransactionsHandler = new Hono()
  .post('/wallet_transactions', sValidator('json', WalletTransactionCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/wallet_transactions/:lago_id',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet_transactions/:lago_id/payment_url',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wallet_transactions/:lago_id/consumptions',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wallet_transactions/:lago_id/fundings',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
