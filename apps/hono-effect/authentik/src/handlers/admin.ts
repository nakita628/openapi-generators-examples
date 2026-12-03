import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { PatchedSettingsRequestSchema, SettingsRequestSchema, UsageEnumSchema } from '../components'

export const adminHandler = new Hono()
  .get('/admin/apps/', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/file/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          manageable_only: Schema.String.check(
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
          search: Schema.optionalKey(Schema.String),
          usage: UsageEnumSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('media'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/file/',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File),
          name: Schema.optionalKey(Schema.String),
          usage: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('media'))),
        }).annotate({
          description: "Base serializer class which doesn't implement create/update methods",
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/file/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          usage: UsageEnumSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('media'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/file/used_by/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/models/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter_has_attributes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/settings/', (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/settings/',
    sValidator('json', Schema.toStandardSchemaV1(SettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/settings/',
    sValidator('json', Schema.toStandardSchemaV1(PatchedSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/system/', (c) => { throw new Error('Not implemented') })
  .post('/admin/system/', (c) => { throw new Error('Not implemented') })
  .get('/admin/version/', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/version/history/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/version/history/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
