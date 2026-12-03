import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  DatabaseRestApiPostSchema,
  DatabaseRestApiPutSchema,
  DatabaseTestConnectionSchemaSchema,
  DatabaseValidateParametersSchemaSchema,
} from '../components'

export const databaseHandler = new Hono()
  .get('/database/', (c) => { throw new Error('Not implemented') })
  .post(
    '/database/',
    sValidator('json', Schema.toStandardSchemaV1(DatabaseRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/database/_info', (c) => { throw new Error('Not implemented') })
  .get('/database/available/', (c) => { throw new Error('Not implemented') })
  .get('/database/export/', (c) => { throw new Error('Not implemented') })
  .post(
    '/database/import/',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          formData: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'upload file (ZIP)' }),
          ),
          overwrite: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'overwrite existing databases?' }),
          ),
          passwords: Schema.optionalKey(
            Schema.String.annotate({ description: 'JSON map of passwords for each file' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/database/test_connection',
    sValidator('json', Schema.toStandardSchemaV1(DatabaseTestConnectionSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/database/validate_parameters',
    sValidator('json', Schema.toStandardSchemaV1(DatabaseValidateParametersSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/database/:pk',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .put(
    '/database/:pk',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    sValidator('json', Schema.toStandardSchemaV1(DatabaseRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/database/:pk',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .get(
    '/database/:pk/function_names/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .get(
    '/database/:pk/related_objects/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .get(
    '/database/:pk/schemas/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .get(
    '/database/:pk/select_star/:table_name/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          table_name: Schema.String,
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ schema_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/database/:pk/select_star/:table_name/:schema_name/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          table_name: Schema.String,
          schema_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/database/:pk/table/:table_name/:schema_name/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          table_name: Schema.String,
          schema_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
