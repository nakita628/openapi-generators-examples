import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SortSchema, StockV3HistoricalFeedSchema, StockV3LatestFeedSchema } from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/stocks/:feed/bars',
    tbValidator('param', Type.Object({ feed: StockV3HistoricalFeedSchema })),
    tbValidator(
      'query',
      Type.Object({
        symbols: Type.String(),
        timeframe: Type.String(),
        start: Type.Union([Type.String({ format: 'date-time' }), Type.String({ format: 'date' })]),
        end: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.String({ format: 'date' })]),
        ),
        sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
        page_size: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/latest/bars',
    tbValidator('param', Type.Object({ feed: StockV3LatestFeedSchema })),
    tbValidator('query', Type.Object({ symbols: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/latest/quotes',
    tbValidator('param', Type.Object({ feed: StockV3LatestFeedSchema })),
    tbValidator('query', Type.Object({ symbols: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/latest/trades',
    tbValidator('param', Type.Object({ feed: StockV3LatestFeedSchema })),
    tbValidator('query', Type.Object({ symbols: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/quotes',
    tbValidator('param', Type.Object({ feed: StockV3HistoricalFeedSchema })),
    tbValidator(
      'query',
      Type.Object({
        symbols: Type.String(),
        start: Type.Union([Type.String({ format: 'date-time' }), Type.String({ format: 'date' })]),
        end: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.String({ format: 'date' })]),
        ),
        sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
        page_size: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/snapshots',
    tbValidator('param', Type.Object({ feed: StockV3LatestFeedSchema })),
    tbValidator('query', Type.Object({ symbols: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/trades',
    tbValidator('param', Type.Object({ feed: StockV3HistoricalFeedSchema })),
    tbValidator(
      'query',
      Type.Object({
        symbols: Type.String(),
        start: Type.Union([Type.String({ format: 'date-time' }), Type.String({ format: 'date' })]),
        end: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.String({ format: 'date' })]),
        ),
        sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
        page_size: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
