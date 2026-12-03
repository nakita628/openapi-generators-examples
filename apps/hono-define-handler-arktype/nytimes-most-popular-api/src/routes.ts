import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DesFacetSchema = type('unknown[] | string')

export type DesFacet = typeof DesFacetSchema.infer

export const GeoFacetSchema = type('unknown[] | string | null')

export type GeoFacet = typeof GeoFacetSchema.infer

export const OrgFacetSchema = type('unknown[] | null')

export type OrgFacet = typeof OrgFacetSchema.infer

export const PerFacetSchema = type('unknown[] | null')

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
})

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
})

export type ArticleWithCountType = typeof ArticleWithCountTypeSchema.infer

export const OffSetParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const SectionParamsSchema = type.enumerated(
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
)
export const SharedTypesParamsSchema = type(
  "'digg' | 'email' | 'facebook' | 'mixx' | 'myspace' | 'permalink' | 'timespeople' | 'twitter' | 'yahoobuzz'",
)
export const TimePeriodParamsSchema = type("'1' | '7' | '30'")

export const ApiKeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getMostemailedSectionTimePeriodJsonHandler = defineHandler({
  param: {
    '~standard': type({
      section: type.enumerated(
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
      'time-period': "'1' | '7' | '30'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(ArticleWithCountTypeSchema).array(),
      'status?': 'string',
    })['~standard'],
  },
})

export const getMostsharedSectionTimePeriodJsonHandler = defineHandler({
  param: {
    '~standard': type({
      section: type.enumerated(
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
      'time-period': "'1' | '7' | '30'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(ArticleSchema).array(),
      'status?': 'string',
    })['~standard'],
  },
})

export const getMostviewedSectionTimePeriodJsonHandler = defineHandler({
  param: {
    '~standard': type({
      section: type.enumerated(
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
      'time-period': "'1' | '7' | '30'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(ArticleSchema).array(),
      'status?': 'string',
    })['~standard'],
  },
})
