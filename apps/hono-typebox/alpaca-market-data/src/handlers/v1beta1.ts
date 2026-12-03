import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CorporateActionEventTypeSchema,
  EventIdSchema,
  MarketTypeSchema,
  OptionFeedSchema,
  SortSchema,
} from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/events/corporate-actions',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.Array(CorporateActionEventTypeSchema)),
        region: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('us'), Type.Literal('non_us')], {
            default: 'all',
          }),
        ),
        since: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        since_id: Type.Optional(EventIdSchema),
        until_id: Type.Optional(EventIdSchema),
      }),
    ),
    tbValidator('header', Type.Object({ 'last-event-id': Type.Optional(EventIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/fixed_income/latest/prices',
    tbValidator('query', Type.Object({ isins: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/fixed_income/latest/quotes',
    tbValidator(
      'query',
      Type.Object({
        isins: Type.String(),
        trade_size: Type.Optional(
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
    '/v1beta1/logos/:symbol',
    tbValidator('param', Type.Object({ symbol: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        placeholder: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/news',
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        symbols: Type.Optional(Type.String({ examples: ['AAPL,TSLA,BTCUSD'] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include_content: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        exclude_contentless: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/options/bars',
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
    '/v1beta1/options/meta/conditions/:ticktype',
    tbValidator(
      'param',
      Type.Object({ ticktype: Type.Union([Type.Literal('trade'), Type.Literal('quote')]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1beta1/options/meta/exchanges', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1beta1/options/quotes/latest',
    tbValidator(
      'query',
      Type.Object({ symbols: Type.String(), feed: Type.Optional(OptionFeedSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/options/snapshots',
    tbValidator(
      'query',
      Type.Object({
        symbols: Type.String(),
        feed: Type.Optional(OptionFeedSchema),
        updated_since: Type.Optional(Type.String({ format: 'date-time' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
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
    '/v1beta1/options/snapshots/:underlying_symbol',
    tbValidator('param', Type.Object({ underlying_symbol: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        feed: Type.Optional(OptionFeedSchema),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updated_since: Type.Optional(Type.String({ format: 'date-time' })),
        page_token: Type.Optional(Type.String()),
        type: Type.Optional(Type.Union([Type.Literal('call'), Type.Literal('put')])),
        strike_price_gte: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        strike_price_lte: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expiration_date: Type.Optional(Type.String({ format: 'date' })),
        expiration_date_gte: Type.Optional(Type.String({ format: 'date' })),
        expiration_date_lte: Type.Optional(Type.String({ format: 'date' })),
        root_symbol: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/options/trades',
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
    '/v1beta1/options/trades/latest',
    tbValidator(
      'query',
      Type.Object({ symbols: Type.String(), feed: Type.Optional(OptionFeedSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/screener/:market_type/movers',
    tbValidator('param', Type.Object({ market_type: MarketTypeSchema })),
    tbValidator(
      'query',
      Type.Object({
        top: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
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
    '/v1beta1/screener/stocks/most-actives',
    tbValidator(
      'query',
      Type.Object({
        by: Type.Optional(
          Type.Union([Type.Literal('volume'), Type.Literal('trades')], { default: 'volume' }),
        ),
        top: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
