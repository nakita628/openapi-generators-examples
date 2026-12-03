import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DesFacetSchema = type('unknown[] | string').configure({ ref: 'DesFacet' })

export type DesFacet = typeof DesFacetSchema.infer

export const GeoFacetSchema = type('unknown[] | string | null').configure({ ref: 'GeoFacet' })

export type GeoFacet = typeof GeoFacetSchema.infer

export const OrgFacetSchema = type('unknown[] | null').configure({ ref: 'OrgFacet' })

export type OrgFacet = typeof OrgFacetSchema.infer

export const PerFacetSchema = type('unknown[] | null').configure({ ref: 'PerFacet' })

export type PerFacet = typeof PerFacetSchema.infer

export const ArticleSchema = type({
  'abstract?': 'string',
  'byline?': 'string',
  'column?': 'string',
  'des_facet?': DesFacetSchema,
  'geo_facet?': GeoFacetSchema,
  'media?': 'unknown[] | string',
  'org_facet?': OrgFacetSchema,
  'per_facet?': PerFacetSchema,
  'published_date?': 'string',
  'section?': 'string',
  'source?': 'string',
  'title?': 'string',
  'url?': 'string',
}).configure({ ref: 'Article' })

export type Article = typeof ArticleSchema.infer

export const ArticleWithCountTypeSchema = type({
  'abstract?': 'string',
  'byline?': 'string',
  'column?': 'string',
  'count_type?': 'string',
  'des_facet?': DesFacetSchema,
  'geo_facet?': GeoFacetSchema,
  'media?': type(
    type({
      'caption?': 'string',
      'copyright?': 'string',
      'media-metadata?': type({
        'format?': 'string',
        'height?': 'number.integer',
        'url?': 'string',
        'width?': 'number.integer',
      }),
      'subtype?': 'string',
      'type?': 'string',
    }),
  ).array(),
  'org_facet?': OrgFacetSchema,
  'per_facet?': PerFacetSchema,
  'published_date?': 'string',
  'section?': 'string',
  'source?': 'string',
  'title?': 'string',
  'url?': 'string',
}).configure({ ref: 'ArticleWithCountType' })

export type ArticleWithCountType = typeof ArticleWithCountTypeSchema.infer

export const OffSetParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const SectionParamsSchema = resolver(
  type.enumerated(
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
  ),
)
export const SharedTypesParamsSchema = resolver(
  type(
    "'digg' | 'email' | 'facebook' | 'mixx' | 'myspace' | 'permalink' | 'timespeople' | 'twitter' | 'yahoobuzz'",
  ),
)
export const TimePeriodParamsSchema = resolver(type("'1' | '7' | '30'"))

export const ApiKeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
