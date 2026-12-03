import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const similarHandler = new Hono().get(
  '/similar',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        link: Schema.Struct({
          link: Schema.String.annotate({ description: 'Any company website. Ex. apple.com' }),
        }),
        page: Schema.StructWithRest(
          Schema.Struct({
            link: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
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
