import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { FormatEnumSchema } from '../components'

export const etfsHandler = new Hono()
  .get(
    '/etfs',
    tbValidator(
      'query',
      Type.Object({
        symbol: Type.Optional(Type.String()),
        figi: Type.Optional(Type.String()),
        isin: Type.Optional(Type.String()),
        cusip: Type.Optional(Type.String()),
        cik: Type.Optional(Type.String()),
        exchange: Type.Optional(Type.String()),
        mic_code: Type.Optional(Type.String()),
        country: Type.Optional(Type.String()),
        format: Type.Optional(FormatEnumSchema),
        delimiter: Type.Optional(Type.String({ default: ';' })),
        show_plan: Type.Optional(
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
        include_delisted: Type.Optional(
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
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        outputsize: Type.Optional(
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
    '/etfs/family',
    tbValidator(
      'query',
      Type.Object({
        country: Type.Optional(Type.String()),
        fund_family: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etfs/list',
    tbValidator(
      'query',
      Type.Object({
        symbol: Type.Optional(Type.String()),
        figi: Type.Optional(Type.String()),
        isin: Type.Optional(Type.String()),
        cusip: Type.Optional(Type.String()),
        cik: Type.Optional(Type.String()),
        country: Type.Optional(Type.String()),
        fund_family: Type.Optional(Type.String()),
        fund_type: Type.Optional(Type.String()),
        format: Type.Optional(FormatEnumSchema),
        delimiter: Type.Optional(Type.String({ default: ';' })),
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
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        outputsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
    '/etfs/type',
    tbValidator(
      'query',
      Type.Object({
        country: Type.Optional(Type.String()),
        fund_type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etfs/world',
    tbValidator(
      'query',
      Type.Object({
        symbol: Type.Optional(Type.String()),
        figi: Type.Optional(Type.String()),
        isin: Type.Optional(Type.String()),
        cusip: Type.Optional(Type.String()),
        country: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etfs/world/composition',
    tbValidator(
      'query',
      Type.Object({
        symbol: Type.Optional(Type.String()),
        figi: Type.Optional(Type.String()),
        isin: Type.Optional(Type.String()),
        cusip: Type.Optional(Type.String()),
        country: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etfs/world/performance',
    tbValidator(
      'query',
      Type.Object({
        symbol: Type.Optional(Type.String()),
        figi: Type.Optional(Type.String()),
        isin: Type.Optional(Type.String()),
        cusip: Type.Optional(Type.String()),
        country: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etfs/world/risk',
    tbValidator(
      'query',
      Type.Object({
        symbol: Type.Optional(Type.String()),
        figi: Type.Optional(Type.String()),
        isin: Type.Optional(Type.String()),
        cusip: Type.Optional(Type.String()),
        country: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etfs/world/summary',
    tbValidator(
      'query',
      Type.Object({
        symbol: Type.Optional(Type.String()),
        figi: Type.Optional(Type.String()),
        isin: Type.Optional(Type.String()),
        cusip: Type.Optional(Type.String()),
        country: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
