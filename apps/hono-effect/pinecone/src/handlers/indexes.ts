import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreateIndexRequestSchema,
  CreateIndexForModelRequestSchema,
  ConfigureIndexRequestSchema,
  CreateBackupRequestSchema,
} from '../components'

export const indexesHandler = new Hono()
  .get('/indexes', (c) => { throw new Error('Not implemented') })
  .post(
    '/indexes',
    sValidator('json', Schema.toStandardSchemaV1(CreateIndexRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:index_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:index_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:index_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ConfigureIndexRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:index_name/backups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          paginationToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:index_name/backups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateBackupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/create-for-model',
    sValidator('json', Schema.toStandardSchemaV1(CreateIndexForModelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
