import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.String),
  msg: Schema.String,
  type: Schema.String,
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const SerpDataSchema = Schema.Struct({ query: Schema.String, website: Schema.String })

export type SerpData = Schema.Schema.Type<typeof SerpDataSchema>

export const ApikeySecurityScheme = {
  description:
    'You can view and manage your API keys in the [Dashboard](https://goog.io/dashboard)',
  in: 'header',
  name: 'apikey',
  type: 'apiKey',
}

export const getHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getV1CrawlQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      answer: Schema.optionalKey(Schema.String),
      results: Schema.optionalKey(Schema.Array(Schema.String)),
      total: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getV1ImagesQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      answers: Schema.optionalKey(Schema.Array(Schema.String)),
      image_results: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            image: Schema.optionalKey(
              Schema.Struct({
                alt: Schema.optionalKey(Schema.String),
                src: Schema.optionalKey(Schema.String),
              }),
            ),
            link: Schema.optionalKey(
              Schema.Struct({
                domain: Schema.optionalKey(Schema.String),
                href: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
      ),
      results: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

export const getV1NewsQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            guidislink: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            link: Schema.optionalKey(Schema.String),
            links: Schema.optionalKey(Schema.String),
            published: Schema.optionalKey(Schema.String),
            published_parsed: Schema.optionalKey(Schema.String),
            source: Schema.optionalKey(Schema.String),
            sub_articles: Schema.optionalKey(Schema.String),
            summary: Schema.optionalKey(Schema.String),
            summary_detail: Schema.optionalKey(Schema.String),
            title: Schema.optionalKey(Schema.String),
            title_detail: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      feed: Schema.optionalKey(
        Schema.Struct({
          generator: Schema.optionalKey(Schema.String),
          generator_detail: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          link: Schema.optionalKey(Schema.String),
          links: Schema.optionalKey(Schema.String),
          publisher: Schema.optionalKey(Schema.String),
          publisher_detail: Schema.optionalKey(Schema.String),
          rights: Schema.optionalKey(Schema.String),
          rights_detail: Schema.optionalKey(Schema.String),
          subtitle: Schema.optionalKey(Schema.String),
          subtitle_detail: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
          updated: Schema.optionalKey(Schema.String),
          updated_parsed: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
})

export const getV1SearchQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      answer: Schema.optionalKey(Schema.String),
      results: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            description: Schema.optionalKey(Schema.String),
            link: Schema.optionalKey(Schema.String),
            title: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      total: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'results' }),
  ),
})

export const postV1SerpIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SerpDataSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      query: Schema.optionalKey(Schema.String),
      searched_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      website: Schema.optionalKey(Schema.String),
    }),
  ),
})
