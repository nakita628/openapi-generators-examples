import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const fedHandler = new Hono()
  .get(
    '/fed/v1/funding-conditions',
    tbValidator(
      'query',
      Type.Object({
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
        sort: Type.Optional(Type.String({ default: 'date.asc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fed/v1/inflation',
    tbValidator(
      'query',
      Type.Object({
        date: Type.Optional(Type.String()),
        'date.any_of': Type.Optional(Type.String()),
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
        sort: Type.Optional(Type.String({ default: 'date.asc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fed/v1/inflation-expectations',
    tbValidator(
      'query',
      Type.Object({
        date: Type.Optional(Type.String()),
        'date.any_of': Type.Optional(Type.String()),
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
        sort: Type.Optional(Type.String({ default: 'date.asc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fed/v1/labor-market',
    tbValidator(
      'query',
      Type.Object({
        date: Type.Optional(Type.String()),
        'date.any_of': Type.Optional(Type.String()),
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
        sort: Type.Optional(Type.String({ default: 'date.asc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fed/v1/treasury-yields',
    tbValidator(
      'query',
      Type.Object({
        date: Type.Optional(Type.String()),
        'date.any_of': Type.Optional(Type.String()),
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
        sort: Type.Optional(Type.String({ default: 'date.asc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
