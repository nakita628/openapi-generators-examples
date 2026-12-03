import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ArticleSchema = Schema.Struct({
  abstract: Schema.optionalKey(Schema.String),
  blog_name: Schema.optionalKey(Schema.String),
  byline: Schema.optionalKey(Schema.String),
  created_date: Schema.optionalKey(Schema.String),
  des_facet: Schema.optionalKey(Schema.Array(Schema.String)),
  geo_facet: Schema.optionalKey(Schema.Array(Schema.String)),
  headline: Schema.optionalKey(Schema.String),
  item_type: Schema.optionalKey(Schema.String),
  kicker: Schema.optionalKey(Schema.String),
  material_type_facet: Schema.optionalKey(Schema.String),
  multimedia: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        caption: Schema.optionalKey(Schema.String),
        copyright: Schema.optionalKey(Schema.String),
        format: Schema.optionalKey(Schema.String),
        height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        subtype: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
        url: Schema.optionalKey(Schema.String),
        width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  org_facet: Schema.optionalKey(Schema.String),
  per_facet: Schema.optionalKey(Schema.Array(Schema.String)),
  published_date: Schema.optionalKey(Schema.String),
  related_urls: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        suggested_link_text: Schema.optionalKey(Schema.String),
        url: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  section: Schema.optionalKey(Schema.String),
  short_url: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  subsection: Schema.optionalKey(Schema.String),
  thumbnail_standard: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  updated_date: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type Article = Schema.Schema.Type<typeof ArticleSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getContentJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      copyright: Schema.optionalKey(Schema.String),
      num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      results: Schema.optionalKey(Schema.Array(ArticleSchema)),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getContentSourceSectionJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ source: Schema.Literals(['all', 'nyt', 'iht']), section: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      copyright: Schema.optionalKey(Schema.String),
      num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      results: Schema.optionalKey(Schema.Array(ArticleSchema)),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getContentSourceSectionTimePeriodJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.Literals(['all', 'nyt', 'iht']),
      section: Schema.String,
      'time-period': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      copyright: Schema.optionalKey(Schema.String),
      num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      results: Schema.optionalKey(Schema.Array(ArticleSchema)),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})
