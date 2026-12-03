import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { TokenCreatePayloadSchema } from '../components'

export const uploadTokensHandler = new Hono()
  .get(
    '/upload-tokens',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sortBy: Schema.optionalKey(Schema.Literals(['createdAt', 'ttl'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/upload-tokens',
    sValidator('json', Schema.toStandardSchemaV1(TokenCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/upload-tokens/:uploadToken',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uploadToken: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/upload-tokens/:uploadToken',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uploadToken: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
