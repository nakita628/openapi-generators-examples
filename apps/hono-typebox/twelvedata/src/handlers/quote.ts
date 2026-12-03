import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { IntervalEnumSchema, TypeEnumSchema, FormatEnumSchema } from '../components'

export const quoteHandler = new Hono().get(
  '/quote',
  tbValidator(
    'query',
    Type.Object({
      symbol: Type.Optional(Type.String()),
      figi: Type.Optional(Type.String()),
      isin: Type.Optional(Type.String()),
      cusip: Type.Optional(Type.String()),
      interval: Type.Optional(IntervalEnumSchema),
      exchange: Type.Optional(Type.String()),
      mic_code: Type.Optional(Type.String()),
      country: Type.Optional(Type.String()),
      volume_time_period: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '9' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      type: Type.Optional(TypeEnumSchema),
      format: Type.Optional(FormatEnumSchema),
      delimiter: Type.Optional(Type.String({ default: ';' })),
      prepost: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            default: 'false',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      eod: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            default: 'false',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      rolling_period: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '24' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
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
      timezone: Type.Optional(Type.String({ default: 'Exchange' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
