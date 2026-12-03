import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/v1/Currencies/history',
    tbValidator(
      'query',
      Type.Object({
        pairs: Type.String(),
        start: Type.String({ format: 'date-time' }),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        interval: Type.Optional(Type.String()),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Currencies/history/supported',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Currencies/rate',
    tbValidator(
      'query',
      Type.Object({
        pairs: Type.String(),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Currencies/rate/supported',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Currencies/summary',
    tbValidator(
      'query',
      Type.Object({
        pairs: Type.String(),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Currencies/summary/supported',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/benchmark/history',
    tbValidator(
      'query',
      Type.Object({
        metals: Type.String(),
        start: Type.String({ format: 'date-time' }),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        interval: Type.Optional(Type.String()),
        historicalfx: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        currency: Type.Optional(Type.String()),
        unitofmeasure: Type.Optional(
          Type.Union([
            Type.Literal('mg'),
            Type.Literal('g'),
            Type.Literal('kg'),
            Type.Literal('gr'),
            Type.Literal('oz'),
            Type.Literal('toz'),
            Type.Literal('ct'),
            Type.Literal('dwt'),
          ]),
        ),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/benchmark/summary',
    tbValidator(
      'query',
      Type.Object({
        metals: Type.String(),
        currency: Type.Optional(Type.String()),
        unitofmeasure: Type.Optional(
          Type.Union([
            Type.Literal('mg'),
            Type.Literal('g'),
            Type.Literal('kg'),
            Type.Literal('gr'),
            Type.Literal('oz'),
            Type.Literal('toz'),
            Type.Literal('ct'),
            Type.Literal('dwt'),
          ]),
        ),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/benchmark/supported',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/history',
    tbValidator(
      'query',
      Type.Object({
        metals: Type.String(),
        start: Type.String({ format: 'date-time' }),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        interval: Type.Optional(Type.String()),
        historicalfx: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        currency: Type.Optional(Type.String()),
        unitofmeasure: Type.Optional(
          Type.Union([
            Type.Literal('mg'),
            Type.Literal('g'),
            Type.Literal('kg'),
            Type.Literal('gr'),
            Type.Literal('oz'),
            Type.Literal('toz'),
            Type.Literal('ct'),
            Type.Literal('dwt'),
          ]),
        ),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/performance',
    tbValidator(
      'query',
      Type.Object({
        metals: Type.String(),
        currency: Type.Optional(Type.String()),
        unitofmeasure: Type.Optional(
          Type.Union([
            Type.Literal('mg'),
            Type.Literal('g'),
            Type.Literal('kg'),
            Type.Literal('gr'),
            Type.Literal('oz'),
            Type.Literal('toz'),
            Type.Literal('ct'),
            Type.Literal('dwt'),
          ]),
        ),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/performance/annual',
    tbValidator(
      'query',
      Type.Object({
        metals: Type.String(),
        currency: Type.Optional(Type.String()),
        unitofmeasure: Type.Optional(
          Type.Union([
            Type.Literal('mg'),
            Type.Literal('g'),
            Type.Literal('kg'),
            Type.Literal('gr'),
            Type.Literal('oz'),
            Type.Literal('toz'),
            Type.Literal('ct'),
            Type.Literal('dwt'),
          ]),
        ),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        years: Type.Optional(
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
    '/api/v1/Metals/spot/ratio/history',
    tbValidator(
      'query',
      Type.Object({
        pairs: Type.String(),
        start: Type.String({ format: 'date-time' }),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        interval: Type.Optional(Type.String()),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/ratio/summary',
    tbValidator(
      'query',
      Type.Object({
        pairs: Type.String(),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/summary',
    tbValidator(
      'query',
      Type.Object({
        metals: Type.String(),
        currency: Type.Optional(Type.String()),
        unitofmeasure: Type.Optional(
          Type.Union([
            Type.Literal('mg'),
            Type.Literal('g'),
            Type.Literal('kg'),
            Type.Literal('gr'),
            Type.Literal('oz'),
            Type.Literal('toz'),
            Type.Literal('ct'),
            Type.Literal('dwt'),
          ]),
        ),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/supported',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/supported/currency',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
