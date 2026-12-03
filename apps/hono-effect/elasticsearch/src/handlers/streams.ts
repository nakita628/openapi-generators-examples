import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { TypesDurationSchema, StreamsTypesStreamTypeSchema } from '../components'

export const streamsHandler = new Hono()
  .post(
    '/_streams/:name/_disable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: StreamsTypesStreamTypeSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_streams/:name/_enable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: StreamsTypesStreamTypeSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_streams/status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
