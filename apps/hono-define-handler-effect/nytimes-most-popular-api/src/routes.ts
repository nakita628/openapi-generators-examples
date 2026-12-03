import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DesFacetSchema = Schema.Union([Schema.Array(Schema.Unknown), Schema.String])

export type DesFacet = Schema.Schema.Type<typeof DesFacetSchema>

export const GeoFacetSchema = Schema.NullOr(
  Schema.Union([Schema.Array(Schema.Unknown), Schema.String]),
)

export type GeoFacet = Schema.Schema.Type<typeof GeoFacetSchema>

export const OrgFacetSchema = Schema.NullOr(Schema.Array(Schema.Unknown))

export type OrgFacet = Schema.Schema.Type<typeof OrgFacetSchema>

export const PerFacetSchema = Schema.NullOr(Schema.Array(Schema.Unknown))

export type PerFacet = Schema.Schema.Type<typeof PerFacetSchema>

export const ArticleSchema = Schema.Struct({
  abstract: Schema.optionalKey(Schema.String),
  byline: Schema.optionalKey(Schema.String),
  column: Schema.optionalKey(Schema.String),
  des_facet: Schema.optionalKey(DesFacetSchema),
  geo_facet: Schema.optionalKey(GeoFacetSchema),
  media: Schema.optionalKey(Schema.Union([Schema.Array(Schema.Unknown), Schema.String])),
  org_facet: Schema.optionalKey(OrgFacetSchema),
  per_facet: Schema.optionalKey(PerFacetSchema),
  published_date: Schema.optionalKey(Schema.String),
  section: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type Article = Schema.Schema.Type<typeof ArticleSchema>

export const ArticleWithCountTypeSchema = Schema.Struct({
  abstract: Schema.optionalKey(Schema.String),
  byline: Schema.optionalKey(Schema.String),
  column: Schema.optionalKey(Schema.String),
  count_type: Schema.optionalKey(Schema.String),
  des_facet: Schema.optionalKey(DesFacetSchema),
  geo_facet: Schema.optionalKey(GeoFacetSchema),
  media: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        caption: Schema.optionalKey(Schema.String),
        copyright: Schema.optionalKey(Schema.String),
        'media-metadata': Schema.optionalKey(
          Schema.Struct({
            format: Schema.optionalKey(Schema.String),
            height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            url: Schema.optionalKey(Schema.String),
            width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        subtype: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  org_facet: Schema.optionalKey(OrgFacetSchema),
  per_facet: Schema.optionalKey(PerFacetSchema),
  published_date: Schema.optionalKey(Schema.String),
  section: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type ArticleWithCountType = Schema.Schema.Type<typeof ArticleWithCountTypeSchema>

export const OffSetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
export const SectionParamsSchema = Schema.Literals([
  'Arts',
  'Automobiles',
  'Blogs',
  'Books',
  'Business Day',
  'Education',
  'Fashion & Style',
  'Food',
  'Health',
  'Job Market',
  'Magazine',
  'membercenter',
  'Movies',
  'Multimedia',
  'N.Y.%20%2F%20Region',
  'NYT Now',
  'Obituaries',
  'Open',
  'Opinion',
  'Public Editor',
  'Real Estate',
  'Science',
  'Sports',
  'Style',
  'Sunday Review',
  'T Magazine',
  'Technology',
  'The Upshot',
  'Theater',
  'Times Insider',
  'Today’s Paper',
  'Travel',
  'U.S.',
  'World',
  'Your Money',
  'all-sections',
])
export const SharedTypesParamsSchema = Schema.Literals([
  'digg',
  'email',
  'facebook',
  'mixx',
  'myspace',
  'permalink',
  'timespeople',
  'twitter',
  'yahoobuzz',
])
export const TimePeriodParamsSchema = Schema.Literals(['1', '7', '30'])

export const ApiKeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getMostemailedSectionTimePeriodJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      section: Schema.Literals([
        'Arts',
        'Automobiles',
        'Blogs',
        'Books',
        'Business Day',
        'Education',
        'Fashion & Style',
        'Food',
        'Health',
        'Job Market',
        'Magazine',
        'membercenter',
        'Movies',
        'Multimedia',
        'N.Y.%20%2F%20Region',
        'NYT Now',
        'Obituaries',
        'Open',
        'Opinion',
        'Public Editor',
        'Real Estate',
        'Science',
        'Sports',
        'Style',
        'Sunday Review',
        'T Magazine',
        'Technology',
        'The Upshot',
        'Theater',
        'Times Insider',
        'Today’s Paper',
        'Travel',
        'U.S.',
        'World',
        'Your Money',
        'all-sections',
      ]),
      'time-period': Schema.Literals(['1', '7', '30']),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      copyright: Schema.optionalKey(Schema.String),
      num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      results: Schema.optionalKey(Schema.Array(ArticleWithCountTypeSchema)),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMostsharedSectionTimePeriodJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      section: Schema.Literals([
        'Arts',
        'Automobiles',
        'Blogs',
        'Books',
        'Business Day',
        'Education',
        'Fashion & Style',
        'Food',
        'Health',
        'Job Market',
        'Magazine',
        'membercenter',
        'Movies',
        'Multimedia',
        'N.Y.%20%2F%20Region',
        'NYT Now',
        'Obituaries',
        'Open',
        'Opinion',
        'Public Editor',
        'Real Estate',
        'Science',
        'Sports',
        'Style',
        'Sunday Review',
        'T Magazine',
        'Technology',
        'The Upshot',
        'Theater',
        'Times Insider',
        'Today’s Paper',
        'Travel',
        'U.S.',
        'World',
        'Your Money',
        'all-sections',
      ]),
      'time-period': Schema.Literals(['1', '7', '30']),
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

export const getMostviewedSectionTimePeriodJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      section: Schema.Literals([
        'Arts',
        'Automobiles',
        'Blogs',
        'Books',
        'Business Day',
        'Education',
        'Fashion & Style',
        'Food',
        'Health',
        'Job Market',
        'Magazine',
        'membercenter',
        'Movies',
        'Multimedia',
        'N.Y.%20%2F%20Region',
        'NYT Now',
        'Obituaries',
        'Open',
        'Opinion',
        'Public Editor',
        'Real Estate',
        'Science',
        'Sports',
        'Style',
        'Sunday Review',
        'T Magazine',
        'Technology',
        'The Upshot',
        'Theater',
        'Times Insider',
        'Today’s Paper',
        'Travel',
        'U.S.',
        'World',
        'Your Money',
        'all-sections',
      ]),
      'time-period': Schema.Literals(['1', '7', '30']),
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
