import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          posten: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ belegUuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/pdf/belege/:belegUuid',
    describeRoute({
      responses: { '200': { description: 'A particular `Beleg` in its PDF representation.' } },
      security: [],
      tags: ['export'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ belegUuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/qr/belege/:belegUuid',
    describeRoute({
      responses: { '200': { description: 'The RKSV QR-Code as PNG file.' } },
      security: [],
      tags: ['export'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ belegUuid: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ belegUuid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          qr: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(42))),
          dialect: Schema.Literals(['escpos', 'escposlite', 'star', 'text']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('escpos')),
          ),
          encoding: Schema.Literals(['raw', 'base64']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('raw')),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
