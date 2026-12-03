import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ArticleSchema = Schema.Struct({
  abstract: Schema.optionalKey(Schema.String),
  byline: Schema.optionalKey(Schema.String),
  created_date: Schema.optionalKey(Schema.String),
  des_facet: Schema.optionalKey(Schema.Array(Schema.String)),
  geo_facet: Schema.optionalKey(Schema.Array(Schema.String)),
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
  org_facet: Schema.optionalKey(Schema.Array(Schema.String)),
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
  subsection: Schema.optionalKey(Schema.String),
  thumbnail_standard: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  updated_date: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type Article = Schema.Schema.Type<typeof ArticleSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getSectionFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      section: Schema.Literals([
        'home',
        'opinion',
        'world',
        'national',
        'politics',
        'upshot',
        'nyregion',
        'business',
        'technology',
        'science',
        'health',
        'sports',
        'arts',
        'books',
        'movies',
        'theater',
        'sundayreview',
        'fashion',
        'tmagazine',
        'food',
        'travel',
        'magazine',
        'realestate',
        'automobiles',
        'obituaries',
        'insider',
      ]),
      format: Schema.Literals(['json', 'jsonp']),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ callback: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ results: Schema.optionalKey(Schema.Array(ArticleSchema)) }),
  ),
})
