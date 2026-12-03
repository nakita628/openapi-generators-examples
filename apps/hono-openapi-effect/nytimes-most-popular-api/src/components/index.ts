import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DesFacetSchema = Schema.Union([Schema.Array(Schema.Unknown), Schema.String]).annotate({
  identifier: 'DesFacet',
})

export type DesFacet = Schema.Schema.Type<typeof DesFacetSchema>

export const GeoFacetSchema = Schema.NullOr(
  Schema.Union([Schema.Array(Schema.Unknown), Schema.String]),
).annotate({ identifier: 'GeoFacet' })

export type GeoFacet = Schema.Schema.Type<typeof GeoFacetSchema>

export const OrgFacetSchema = Schema.NullOr(Schema.Array(Schema.Unknown)).annotate({
  identifier: 'OrgFacet',
})

export type OrgFacet = Schema.Schema.Type<typeof OrgFacetSchema>

export const PerFacetSchema = Schema.NullOr(Schema.Array(Schema.Unknown)).annotate({
  identifier: 'PerFacet',
})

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
}).annotate({ identifier: 'Article' })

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
}).annotate({ identifier: 'ArticleWithCountType' })

export type ArticleWithCountType = Schema.Schema.Type<typeof ArticleWithCountTypeSchema>

export const OffSetParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
  ),
)
export const SectionParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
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
  ),
)
export const SharedTypesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'digg',
      'email',
      'facebook',
      'mixx',
      'myspace',
      'permalink',
      'timespeople',
      'twitter',
      'yahoobuzz',
    ]),
  ),
)
export const TimePeriodParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['1', '7', '30'])),
)

export const ApiKeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
