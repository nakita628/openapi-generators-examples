import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CryptoHistoricalLocSchema, CryptoLatestLocSchema, SortSchema } from '../components'

export const v1beta3Handler = new Hono()
  .get(
    '/v1beta3/crypto/:loc/bars',
    tbValidator('param', Type.Object({ loc: CryptoHistoricalLocSchema })),
    tbValidator(
      'query',
      Type.Object({
        symbols: Type.String(),
        timeframe: Type.String(),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/latest/bars',
    tbValidator('param', Type.Object({ loc: CryptoLatestLocSchema })),
    tbValidator('query', Type.Object({ symbols: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/latest/orderbooks',
    tbValidator('param', Type.Object({ loc: CryptoLatestLocSchema })),
    tbValidator('query', Type.Object({ symbols: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/latest/quotes',
    tbValidator('param', Type.Object({ loc: CryptoLatestLocSchema })),
    tbValidator('query', Type.Object({ symbols: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/latest/trades',
    tbValidator('param', Type.Object({ loc: CryptoLatestLocSchema })),
    tbValidator('query', Type.Object({ symbols: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/quotes',
    tbValidator('param', Type.Object({ loc: CryptoHistoricalLocSchema })),
    tbValidator(
      'query',
      Type.Object({
        symbols: Type.String(),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/snapshots',
    tbValidator('param', Type.Object({ loc: CryptoLatestLocSchema })),
    tbValidator('query', Type.Object({ symbols: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/trades',
    tbValidator('param', Type.Object({ loc: CryptoHistoricalLocSchema })),
    tbValidator(
      'query',
      Type.Object({
        symbols: Type.String(),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
