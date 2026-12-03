import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WalletTransactionCreateInputSchema } from '../components'

export const walletTransactionsHandler = new Hono()
  .post('/wallet_transactions', sValidator('json', WalletTransactionCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/wallet_transactions/:lago_id',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['bb0a27be-51f7-4f4f-aad0-2abc80534c0f'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet_transactions/:lago_id/payment_url',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wallet_transactions/:lago_id/consumptions',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wallet_transactions/:lago_id/fundings',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
