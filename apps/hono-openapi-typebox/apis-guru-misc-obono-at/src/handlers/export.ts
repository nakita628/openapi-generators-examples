import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const exportHandler = new Hono()
  .get(
    '/export/csv/registrierkassen/:registrierkasseUuid/belege',
    describeRoute({
      responses: {
        '200': {
          description:
            'The exported data of a particular `Registrierkasse` in its CSV representation.',
        },
      },
      tags: ['export'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ registrierkasseUuid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/dep131/registrierkassen/:registrierkasseUuid/belege',
    describeRoute({
      responses: {
        '200': {
          description:
            'The exported data of a particular `Registrierkasse` in its DEP131 / CSV representation.',
        },
      },
      tags: ['export'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ registrierkasseUuid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ before: Type.Optional(Type.String()), after: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/dep7/registrierkassen/:registrierkasseUuid/belege',
    describeRoute({
      responses: {
        '200': {
          description:
            'The exported data of a particular `Registrierkasse` in its DEP7 representation.',
        },
      },
      tags: ['export'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ registrierkasseUuid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ before: Type.Optional(Type.String()), after: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/gobd/registrierkassen/:registrierkasseUuid',
    describeRoute({
      responses: {
        '200': {
          description:
            'The exported data of a particular `Registrierkasse` in its GoBD representation.',
        },
      },
      tags: ['export'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ registrierkasseUuid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ before: Type.Optional(Type.String()), after: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/html/belege/:belegUuid',
    describeRoute({
      responses: { '200': { description: 'A particular `Beleg` in its HTML representation.' } },
      security: [],
      tags: ['export'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ belegUuid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/pdf/belege/:belegUuid',
    describeRoute({
      responses: { '200': { description: 'A particular `Beleg` in its PDF representation.' } },
      security: [],
      tags: ['export'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ belegUuid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/qr/belege/:belegUuid',
    describeRoute({
      responses: { '200': { description: 'The RKSV QR-Code as PNG file.' } },
      security: [],
      tags: ['export'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ belegUuid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/thermal-print/belege/:belegUuid',
    describeRoute({
      responses: {
        '200': { description: 'A particular `Beleg` in its ESC/POS or STAR representation.' },
      },
      security: [],
      tags: ['export'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ belegUuid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/xls/registrierkassen/:registrierkasseUuid/belege',
    describeRoute({
      responses: {
        '200': {
          description:
            'The exported data of a particular `Registrierkasse` in its Microsoft Excel representation.',
        },
      },
      tags: ['export'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ registrierkasseUuid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ before: Type.Optional(Type.String()), after: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
