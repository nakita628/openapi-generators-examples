import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { NewSecretSchema, SecretUpdateSchema } from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-z0-9-]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NewSecretSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/:secretID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secretID: Schema.String.annotate({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets/:secretID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secretID: Schema.String.annotate({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SecretUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secrets/:secretID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secretID: Schema.String.annotate({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
