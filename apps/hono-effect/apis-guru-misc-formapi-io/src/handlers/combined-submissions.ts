import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const combinedSubmissionsHandler = new Hono()
  .get(
    '/combined_submissions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          per_page: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(50),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/combined_submissions',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          metadata: Schema.optionalKey(Schema.Struct({})),
          password: Schema.optionalKey(Schema.String),
          submission_ids: Schema.Array(Schema.String),
          test: Schema.optionalKey(Schema.Boolean),
        }).annotate({
          jsonSchemaExamples: [
            {
              expires_in: 300,
              metadata: { bar: 'baz', foo: 123 },
              password: 'p@ssword',
              submission_ids: ['sub_000000000000000001', 'sub_000000000000000002'],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/combined_submissions/:combined_submission_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ combined_submission_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/combined_submissions/:combined_submission_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ combined_submission_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
