import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CreateApiKeySchema, PatchApiKeySchema } from '../components'

export const keysHandler = new Hono()
  .get(
    '/keys',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/keys', sValidator('json', Schema.toStandardSchemaV1(CreateApiKeySchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/keys/:uidOrKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uidOrKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:uidOrKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uidOrKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/keys/:uidOrKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uidOrKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PatchApiKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
