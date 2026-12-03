import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CreateVolumeRequestContentSchema, UpdateVolumeRequestContentSchema } from '../components'

export const volumesHandler = new Hono()
  .get(
    '/volumes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_name: Schema.String,
          schema_name: Schema.String,
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(10000)),
          ),
          page_token: Schema.optionalKey(Schema.String),
          include_browse: Schema.String.check(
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
  .post(
    '/volumes',
    sValidator('json', Schema.toStandardSchemaV1(CreateVolumeRequestContentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/volumes/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_browse: Schema.String.check(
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
  .delete(
    '/volumes/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/volumes/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateVolumeRequestContentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
