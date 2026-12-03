import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const historyHandler = new Hono().get(
  '/history',
  tbValidator(
    'query',
    Type.Object({
      dateFrom: Type.String({
        pattern: '^(\\\\d{4})-(\\\\d{2})-(\\\\d{2})T(\\\\d{2}):(\\\\d{2}):(\\\\d{2})$',
      }),
      dateTo: Type.String({
        pattern: '^(\\\\d{4})-(\\\\d{2})-(\\\\d{2})T(\\\\d{2}):(\\\\d{2}):(\\\\d{2})$',
      }),
      fields: Type.Optional(Type.Array(Type.String())),
      include: Type.Optional(Type.Array(Type.String())),
      exclude: Type.Optional(Type.Array(Type.String())),
      page: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({
              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              default: '1',
            }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      pageSize: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({
              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              default: '100',
            }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      sort: Type.Optional(Type.String({ default: 'transDateTime,asc' })),
      settled: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      apikey: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
      apisecret: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
      apiticket: Type.String({ pattern: '^[a-zA-Z][a-zA-Z0-9-]{39,100}$' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
