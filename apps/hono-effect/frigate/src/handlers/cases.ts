import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ExportCaseCreateBodySchema, ExportCaseUpdateBodySchema } from '../components'

export const casesHandler = new Hono()
  .get('/cases', (c) => { throw new Error('Not implemented') })
  .post(
    '/cases',
    sValidator('json', Schema.toStandardSchemaV1(ExportCaseCreateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cases/:case_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ case_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cases/:case_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ case_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delete_exports: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cases/:case_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ case_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ExportCaseUpdateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cases/:case_id/download',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ case_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
