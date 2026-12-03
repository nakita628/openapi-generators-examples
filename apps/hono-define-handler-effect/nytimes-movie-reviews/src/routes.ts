import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CriticSchema = Schema.Struct({
  bio: Schema.optionalKey(Schema.String),
  display_name: Schema.optionalKey(Schema.String),
  multimedia: Schema.optionalKey(
    Schema.Struct({
      resource: Schema.optionalKey(
        Schema.Struct({
          credit: Schema.optionalKey(Schema.String),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          src: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }),
  ),
  seo_name: Schema.optionalKey(Schema.String),
  sort_name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
})

export type Critic = Schema.Schema.Type<typeof CriticSchema>

export const MovieSchema = Schema.Struct({
  byline: Schema.optionalKey(Schema.String),
  critics_pick: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  date_updated: Schema.optionalKey(Schema.String),
  display_title: Schema.optionalKey(Schema.String),
  headline: Schema.optionalKey(Schema.String),
  link: Schema.optionalKey(
    Schema.Struct({
      suggested_link_text: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(Schema.String),
    }),
  ),
  mpaa_rating: Schema.optionalKey(Schema.String),
  multimedia: Schema.optionalKey(
    Schema.Struct({
      resource: Schema.optionalKey(
        Schema.Struct({
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          src: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }),
  ),
  opening_date: Schema.optionalKey(Schema.String),
  publication_date: Schema.optionalKey(Schema.String),
  summary_short: Schema.optionalKey(Schema.String),
})

export type Movie = Schema.Schema.Type<typeof MovieSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getCriticsResourceTypeJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'resource-type': Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      copyright: Schema.optionalKey(Schema.String),
      num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      results: Schema.optionalKey(Schema.Array(CriticSchema)),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getReviewsSearchJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      'critics-pick': Schema.optionalKey(Schema.Literals(['Y', 'N'])),
      reviewer: Schema.optionalKey(Schema.String),
      'publication-date': Schema.optionalKey(Schema.String),
      'opening-date': Schema.optionalKey(Schema.String),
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      order: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      copyright: Schema.optionalKey(Schema.String),
      num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      results: Schema.optionalKey(Schema.Array(MovieSchema)),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getReviewsResourceTypeJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'resource-type': Schema.Literals(['all', 'picks']) }),
  ),
  query: Schema.toStandardSchemaV1(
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
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      order: Schema.Literals(['by-title', 'by-publication-date', 'by-opening-date']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('by-publication-date')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      copyright: Schema.optionalKey(Schema.String),
      num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      results: Schema.optionalKey(Schema.Array(MovieSchema)),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})
