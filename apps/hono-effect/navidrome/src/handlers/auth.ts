import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CredentialsRequestSchema, PasswordChangeRequestSchema } from '../components'

export const authHandler = new Hono()
  .get(
    '/auth/grants',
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/grants/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/login',
    sValidator('json', Schema.toStandardSchemaV1(CredentialsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/setup',
    sValidator('json', Schema.toStandardSchemaV1(CredentialsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/password',
    sValidator('json', Schema.toStandardSchemaV1(PasswordChangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
