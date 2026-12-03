import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const searchHandler = new Hono().get(
  '/search',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        terms: Schema.StructWithRest(
          Schema.Struct({
            link: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['terms'].every((key) => key in input))),
        page: Schema.StructWithRest(
          Schema.Struct({
            link: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(Schema.makeFilter((input) => ['page'].every((key) => key in input)))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
