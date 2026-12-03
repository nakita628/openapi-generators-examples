import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const exportHandler = new Hono()
  .get(
    '/export/csv/registrierkassen/:registrierkasseUuid/belege',
    tbValidator('param', Type.Object({ registrierkasseUuid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        before: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        posten: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/dep131/registrierkassen/:registrierkasseUuid/belege',
    tbValidator('param', Type.Object({ registrierkasseUuid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ before: Type.Optional(Type.String()), after: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/dep7/registrierkassen/:registrierkasseUuid/belege',
    tbValidator('param', Type.Object({ registrierkasseUuid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ before: Type.Optional(Type.String()), after: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/gobd/registrierkassen/:registrierkasseUuid',
    tbValidator('param', Type.Object({ registrierkasseUuid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ before: Type.Optional(Type.String()), after: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/html/belege/:belegUuid',
    tbValidator('param', Type.Object({ belegUuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/pdf/belege/:belegUuid',
    tbValidator('param', Type.Object({ belegUuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/qr/belege/:belegUuid',
    tbValidator('param', Type.Object({ belegUuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/thermal-print/belege/:belegUuid',
    tbValidator('param', Type.Object({ belegUuid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        qr: Type.Optional(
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
        width: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '42' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dialect: Type.Optional(
          Type.Union(
            [
              Type.Literal('escpos'),
              Type.Literal('escposlite'),
              Type.Literal('star'),
              Type.Literal('text'),
            ],
            { default: 'escpos' },
          ),
        ),
        encoding: Type.Optional(
          Type.Union([Type.Literal('raw'), Type.Literal('base64')], { default: 'raw' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/xls/registrierkassen/:registrierkasseUuid/belege',
    tbValidator('param', Type.Object({ registrierkasseUuid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ before: Type.Optional(Type.String()), after: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
