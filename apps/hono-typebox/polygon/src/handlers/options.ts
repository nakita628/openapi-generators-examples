import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const optionsHandler = new Hono()
  .get(
    '/options/v1/admin-messages',
    tbValidator(
      'query',
      Type.Object({
        timestamp: Type.Optional(Type.String()),
        'timestamp.gt': Type.Optional(Type.String()),
        'timestamp.gte': Type.Optional(Type.String()),
        'timestamp.lt': Type.Optional(Type.String()),
        'timestamp.lte': Type.Optional(Type.String()),
        exchange: Type.Optional(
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
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'timestamp.asc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/analytics',
    tbValidator(
      'query',
      Type.Object({
        ticker: Type.Optional(Type.String()),
        'ticker.any_of': Type.Optional(Type.String()),
        underlying_ticker: Type.Optional(Type.String()),
        'underlying_ticker.any_of': Type.Optional(Type.String()),
        expiration_date: Type.Optional(Type.String()),
        contract_type: Type.Optional(Type.Union([Type.Literal('call'), Type.Literal('put')])),
        'contract_type.any_of': Type.Optional(
          Type.Union([Type.Literal('call'), Type.Literal('put')]),
        ),
        date: Type.Optional(Type.String()),
        'date.gt': Type.Optional(Type.String()),
        'date.gte': Type.Optional(Type.String()),
        'date.lt': Type.Optional(Type.String()),
        'date.lte': Type.Optional(Type.String()),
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
  .get(
    '/options/v1/analytics/expiration',
    tbValidator(
      'query',
      Type.Object({
        underlying_ticker: Type.Optional(Type.String()),
        'underlying_ticker.any_of': Type.Optional(Type.String()),
        expiration_date: Type.Optional(Type.String()),
        'expiration_date.gt': Type.Optional(Type.String()),
        'expiration_date.gte': Type.Optional(Type.String()),
        'expiration_date.lt': Type.Optional(Type.String()),
        'expiration_date.lte': Type.Optional(Type.String()),
        date: Type.Optional(Type.String()),
        'date.gt': Type.Optional(Type.String()),
        'date.gte': Type.Optional(Type.String()),
        'date.lt': Type.Optional(Type.String()),
        'date.lte': Type.Optional(Type.String()),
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
  .get(
    '/options/v1/analytics/strike',
    tbValidator(
      'query',
      Type.Object({
        underlying_ticker: Type.Optional(Type.String()),
        'underlying_ticker.any_of': Type.Optional(Type.String()),
        strike_price: Type.Optional(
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
        'strike_price.gt': Type.Optional(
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
        'strike_price.gte': Type.Optional(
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
        'strike_price.lt': Type.Optional(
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
        'strike_price.lte': Type.Optional(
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
        date: Type.Optional(Type.String()),
        'date.gt': Type.Optional(Type.String()),
        'date.gte': Type.Optional(Type.String()),
        'date.lt': Type.Optional(Type.String()),
        'date.lte': Type.Optional(Type.String()),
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
  .get(
    '/options/v1/analytics/underlying',
    tbValidator(
      'query',
      Type.Object({
        underlying_ticker: Type.Optional(Type.String()),
        'underlying_ticker.any_of': Type.Optional(Type.String()),
        date: Type.Optional(Type.String()),
        'date.gt': Type.Optional(Type.String()),
        'date.gte': Type.Optional(Type.String()),
        'date.lt': Type.Optional(Type.String()),
        'date.lte': Type.Optional(Type.String()),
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
  .get(
    '/options/v1/exchanges',
    tbValidator(
      'query',
      Type.Object({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/open-interest',
    tbValidator(
      'query',
      Type.Object({
        ticker: Type.Optional(Type.String()),
        'ticker.any_of': Type.Optional(Type.String()),
        'ticker.gt': Type.Optional(Type.String()),
        'ticker.gte': Type.Optional(Type.String()),
        'ticker.lt': Type.Optional(Type.String()),
        'ticker.lte': Type.Optional(Type.String()),
        root: Type.Optional(Type.String()),
        'root.any_of': Type.Optional(Type.String()),
        'root.gt': Type.Optional(Type.String()),
        'root.gte': Type.Optional(Type.String()),
        'root.lt': Type.Optional(Type.String()),
        'root.lte': Type.Optional(Type.String()),
        contract_type: Type.Optional(Type.Union([Type.Literal('call'), Type.Literal('put')])),
        'contract_type.any_of': Type.Optional(
          Type.Union([Type.Literal('call'), Type.Literal('put')]),
        ),
        expiration_date: Type.Optional(Type.String()),
        'expiration_date.gt': Type.Optional(Type.String()),
        'expiration_date.gte': Type.Optional(Type.String()),
        'expiration_date.lt': Type.Optional(Type.String()),
        'expiration_date.lte': Type.Optional(Type.String()),
        date: Type.Optional(Type.String()),
        'date.gt': Type.Optional(Type.String()),
        'date.gte': Type.Optional(Type.String()),
        'date.lt': Type.Optional(Type.String()),
        'date.lte': Type.Optional(Type.String()),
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
  .get(
    '/options/v1/open-interest/underlying',
    tbValidator(
      'query',
      Type.Object({
        underlying_ticker: Type.Optional(Type.String()),
        'underlying_ticker.any_of': Type.Optional(Type.String()),
        'underlying_ticker.gt': Type.Optional(Type.String()),
        'underlying_ticker.gte': Type.Optional(Type.String()),
        'underlying_ticker.lt': Type.Optional(Type.String()),
        'underlying_ticker.lte': Type.Optional(Type.String()),
        date: Type.Optional(Type.String()),
        'date.gt': Type.Optional(Type.String()),
        'date.gte': Type.Optional(Type.String()),
        'date.lt': Type.Optional(Type.String()),
        'date.lte': Type.Optional(Type.String()),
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
  .get(
    '/options/v1/unusual-trades',
    tbValidator(
      'query',
      Type.Object({
        ticker: Type.Optional(Type.String()),
        'ticker.any_of': Type.Optional(Type.String()),
        'ticker.gt': Type.Optional(Type.String()),
        'ticker.gte': Type.Optional(Type.String()),
        'ticker.lt': Type.Optional(Type.String()),
        'ticker.lte': Type.Optional(Type.String()),
        sip_timestamp: Type.Optional(Type.String()),
        'sip_timestamp.gt': Type.Optional(Type.String()),
        'sip_timestamp.gte': Type.Optional(Type.String()),
        'sip_timestamp.lt': Type.Optional(Type.String()),
        'sip_timestamp.lte': Type.Optional(Type.String()),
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
        sort: Type.Optional(Type.String({ default: 'sip_timestamp.desc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v3/quotes/:ticker',
    tbValidator('param', Type.Object({ ticker: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        timestamp: Type.Optional(Type.String()),
        'timestamp.gt': Type.Optional(Type.String()),
        'timestamp.gte': Type.Optional(Type.String()),
        'timestamp.lt': Type.Optional(Type.String()),
        'timestamp.lte': Type.Optional(Type.String()),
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
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'timestamp.desc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v3/trades/:ticker',
    tbValidator('param', Type.Object({ ticker: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        timestamp: Type.Optional(Type.String()),
        'timestamp.gt': Type.Optional(Type.String()),
        'timestamp.gte': Type.Optional(Type.String()),
        'timestamp.lt': Type.Optional(Type.String()),
        'timestamp.lte': Type.Optional(Type.String()),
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
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'timestamp.desc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
