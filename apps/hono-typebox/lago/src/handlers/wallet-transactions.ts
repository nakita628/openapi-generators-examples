import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { WalletTransactionCreateInputSchema } from '../components'

export const walletTransactionsHandler = new Hono()
  .post('/wallet_transactions', tbValidator('json', WalletTransactionCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/wallet_transactions/:lago_id',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['bb0a27be-51f7-4f4f-aad0-2abc80534c0f'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet_transactions/:lago_id/payment_url',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wallet_transactions/:lago_id/consumptions',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wallet_transactions/:lago_id/fundings',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
