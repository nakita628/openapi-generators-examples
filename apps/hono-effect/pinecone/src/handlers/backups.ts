import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CreateIndexFromBackupRequestSchema } from '../components'

export const backupsHandler = new Hono()
  .get(
    '/backups',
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
  .get(
    '/backups/:backup_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ backup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/backups/:backup_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ backup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backups/:backup_id/create-index',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ backup_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateIndexFromBackupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
