import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const postReviewHandler = new Hono().post(
  '/post-review',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        user_email: Schema.String.annotate({
          description:
            "User's email must exist and must not use a professional domain (I.E., not from a free service).",
        }),
        user_name: Schema.optionalKey(Schema.String),
        rating: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5]))),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        rating: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
        user_email: Schema.String.annotate({
          jsonSchemaExamples: ['johnsmith@usercompanyxyz.com'],
        }),
        user_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['John'] })),
      }).annotate({
        description:
          'The user_email must use a professional domain, free domains are not supported. ',
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
