import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { PacerCredentialRequestSchema } from '../components'

export const pacerCredentialHandler = new Hono()
  .get(
    '/pacerCredential',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/pacerCredential',
    sValidator('json', Schema.toStandardSchemaV1(PacerCredentialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pacerCredential/:pacerUserId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pacerCredential/:pacerUserId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
