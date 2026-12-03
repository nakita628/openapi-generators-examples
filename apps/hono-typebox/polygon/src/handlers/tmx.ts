import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const tmxHandler = new Hono().get(
  '/tmx/v1/corporate-events',
  tbValidator(
    'query',
    Type.Object({
      date: Type.Optional(Type.String()),
      'date.any_of': Type.Optional(Type.String()),
      'date.gt': Type.Optional(Type.String()),
      'date.gte': Type.Optional(Type.String()),
      'date.lt': Type.Optional(Type.String()),
      'date.lte': Type.Optional(Type.String()),
      type: Type.Optional(Type.String()),
      'type.any_of': Type.Optional(Type.String()),
      'type.gt': Type.Optional(Type.String()),
      'type.gte': Type.Optional(Type.String()),
      'type.lt': Type.Optional(Type.String()),
      'type.lte': Type.Optional(Type.String()),
      status: Type.Optional(Type.String()),
      'status.any_of': Type.Optional(Type.String()),
      'status.gt': Type.Optional(Type.String()),
      'status.gte': Type.Optional(Type.String()),
      'status.lt': Type.Optional(Type.String()),
      'status.lte': Type.Optional(Type.String()),
      ticker: Type.Optional(Type.String()),
      'ticker.any_of': Type.Optional(Type.String()),
      'ticker.gt': Type.Optional(Type.String()),
      'ticker.gte': Type.Optional(Type.String()),
      'ticker.lt': Type.Optional(Type.String()),
      'ticker.lte': Type.Optional(Type.String()),
      isin: Type.Optional(Type.String()),
      'isin.any_of': Type.Optional(Type.String()),
      'isin.gt': Type.Optional(Type.String()),
      'isin.gte': Type.Optional(Type.String()),
      'isin.lt': Type.Optional(Type.String()),
      'isin.lte': Type.Optional(Type.String()),
      trading_venue: Type.Optional(Type.String()),
      'trading_venue.any_of': Type.Optional(Type.String()),
      'trading_venue.gt': Type.Optional(Type.String()),
      'trading_venue.gte': Type.Optional(Type.String()),
      'trading_venue.lt': Type.Optional(Type.String()),
      'trading_venue.lte': Type.Optional(Type.String()),
      tmx_company_id: Type.Optional(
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
      'tmx_company_id.gt': Type.Optional(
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
      'tmx_company_id.gte': Type.Optional(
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
      'tmx_company_id.lt': Type.Optional(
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
      'tmx_company_id.lte': Type.Optional(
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
      tmx_record_id: Type.Optional(Type.String()),
      'tmx_record_id.any_of': Type.Optional(Type.String()),
      'tmx_record_id.gt': Type.Optional(Type.String()),
      'tmx_record_id.gte': Type.Optional(Type.String()),
      'tmx_record_id.lt': Type.Optional(Type.String()),
      'tmx_record_id.lte': Type.Optional(Type.String()),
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
            (value) => Number(value) <= 50000,
            () => 'must be <= 50000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      sort: Type.Optional(Type.String({ default: 'date.desc' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
