import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const bestPodcastsHandler = new Hono().get(
  '/best_podcasts',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        genre_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [93] })),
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
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [2] }),
        ),
        region: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('us'))).annotate({
          jsonSchemaExamples: ['us'],
        }),
        publisher_region: Schema.optionalKey(Schema.String),
        language: Schema.optionalKey(Schema.String),
        sort: Schema.Literals([
          'recent_added_first',
          'oldest_added_first',
          'recent_published_first',
          'oldest_published_first',
          'listen_score',
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('recent_added_first'))),
        safe_mode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
          .annotate({ jsonSchemaExamples: [0] }),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
