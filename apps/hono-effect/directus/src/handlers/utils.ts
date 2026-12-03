import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { FilesSchema, QuerySchema } from '../components'

export const utilsHandler = new Hono()
  .post(
    '/utils/sort/:collection',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Primary key of item to move' }),
          ),
          to: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Primary key of item where to move the current item to',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/import',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.Literals(['add', 'merge']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('add')),
          ),
          dryRun: Schema.optionalKey(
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
          dangerouslyAllowDelete: Schema.optionalKey(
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
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'A JSON file containing an array of `{ collection, items }` objects.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/import/:collection',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          background: Schema.optionalKey(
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
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/export/:collection',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['csv', 'csv_utf8', 'xml', 'json', 'yaml']).annotate({
            description: 'What file format to save the export to.',
          }),
          query: QuerySchema,
          file: Schema.optionalKey(
            FilesSchema.annotate({
              description: 'Optional file metadata to apply to the created file.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/utils/cache/clear', (c) => { throw new Error('Not implemented') })
  .get(
    '/utils/random/string',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
