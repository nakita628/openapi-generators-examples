import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { FormatMoneyMarketFundsListEnumSchema } from '../components'

export const moneyMarketFundsHandler = new Hono()
  .get(
    '/money_market_funds/list',
    tbValidator(
      'query',
      Type.Object({
        symbol: Type.Optional(Type.String()),
        format: Type.Optional(FormatMoneyMarketFundsListEnumSchema),
        delimiter: Type.Optional(Type.String({ default: ';' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        outputsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
    '/money_market_funds/world',
    tbValidator(
      'query',
      Type.Object({
        symbol: Type.Optional(Type.String()),
        figi: Type.Optional(Type.String()),
        isin: Type.Optional(Type.String()),
        dp: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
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
