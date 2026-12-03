import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const searchJsonHandler = new Hono().get(
  '/search.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.String,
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
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        fields: Schema.optionalKey(
          Schema.Literals([
            'all',
            'pages',
            'ticker_symbol',
            'links',
            'taxonomy',
            'combinations',
            'geocodes',
            'article_list',
            'scope_notes',
            'search_api_query',
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
