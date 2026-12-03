import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  SortSchema,
  StockAdjustmentSchema,
  StockAuctionFeedSchema,
  StockHistoricalFeedSchema,
  StockLatestFeedSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/stocks/:symbol/auctions',
    tbValidator('param', Type.Object({ symbol: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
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
        asof: Type.Optional(Type.String()),
        feed: Type.Optional(StockAuctionFeedSchema),
        currency: Type.Optional(Type.String()),
        page_token: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/bars',
    tbValidator('param', Type.Object({ symbol: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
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
        adjustment: Type.Optional(
          Type.Array(StockAdjustmentSchema, { minItems: 1, default: ['raw'] }),
        ),
        asof: Type.Optional(Type.String()),
        feed: Type.Optional(StockHistoricalFeedSchema),
        currency: Type.Optional(Type.String()),
        page_token: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/bars/latest',
    tbValidator('param', Type.Object({ symbol: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        feed: Type.Optional(StockLatestFeedSchema),
        currency: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/quotes',
    tbValidator('param', Type.Object({ symbol: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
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
        asof: Type.Optional(Type.String()),
        feed: Type.Optional(StockHistoricalFeedSchema),
        currency: Type.Optional(Type.String()),
        page_token: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/quotes/latest',
    tbValidator('param', Type.Object({ symbol: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        feed: Type.Optional(StockLatestFeedSchema),
        currency: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/snapshot',
    tbValidator('param', Type.Object({ symbol: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        feed: Type.Optional(StockLatestFeedSchema),
        currency: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/trades',
    tbValidator('param', Type.Object({ symbol: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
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
        asof: Type.Optional(Type.String()),
        feed: Type.Optional(StockHistoricalFeedSchema),
        currency: Type.Optional(Type.String()),
        page_token: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/trades/latest',
    tbValidator('param', Type.Object({ symbol: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        feed: Type.Optional(StockLatestFeedSchema),
        currency: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/auctions',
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
        asof: Type.Optional(Type.String()),
        feed: Type.Optional(StockAuctionFeedSchema),
        currency: Type.Optional(Type.String()),
        page_token: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/bars',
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
        adjustment: Type.Optional(
          Type.Array(StockAdjustmentSchema, { minItems: 1, default: ['raw'] }),
        ),
        asof: Type.Optional(Type.String()),
        feed: Type.Optional(StockHistoricalFeedSchema),
        currency: Type.Optional(Type.String()),
        page_token: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/bars/latest',
    tbValidator(
      'query',
      Type.Object({
        symbols: Type.String(),
        feed: Type.Optional(StockLatestFeedSchema),
        currency: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/meta/conditions/:ticktype',
    tbValidator(
      'param',
      Type.Object({ ticktype: Type.Union([Type.Literal('trade'), Type.Literal('quote')]) }),
    ),
    tbValidator(
      'query',
      Type.Object({ tape: Type.Union([Type.Literal('A'), Type.Literal('B'), Type.Literal('C')]) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/meta/exchanges',
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/quotes',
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
        asof: Type.Optional(Type.String()),
        feed: Type.Optional(StockHistoricalFeedSchema),
        currency: Type.Optional(Type.String()),
        page_token: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/quotes/latest',
    tbValidator(
      'query',
      Type.Object({
        symbols: Type.String(),
        feed: Type.Optional(StockLatestFeedSchema),
        currency: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/snapshots',
    tbValidator(
      'query',
      Type.Object({
        symbols: Type.String(),
        feed: Type.Optional(StockLatestFeedSchema),
        currency: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/trades',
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
        asof: Type.Optional(Type.String()),
        feed: Type.Optional(StockHistoricalFeedSchema),
        currency: Type.Optional(Type.String()),
        page_token: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/trades/latest',
    tbValidator(
      'query',
      Type.Object({
        symbols: Type.String(),
        feed: Type.Optional(StockLatestFeedSchema),
        currency: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
