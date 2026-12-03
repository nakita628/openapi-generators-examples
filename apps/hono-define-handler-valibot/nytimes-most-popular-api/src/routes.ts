import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DesFacetSchema = v.union([v.array(v.any()), v.string()])

export type DesFacet = v.InferOutput<typeof DesFacetSchema>

export const GeoFacetSchema = v.nullable(v.union([v.array(v.any()), v.string()]))

export type GeoFacet = v.InferOutput<typeof GeoFacetSchema>

export const OrgFacetSchema = v.nullable(v.array(v.any()))

export type OrgFacet = v.InferOutput<typeof OrgFacetSchema>

export const PerFacetSchema = v.nullable(v.array(v.any()))

export type PerFacet = v.InferOutput<typeof PerFacetSchema>

export const ArticleSchema = v.partial(
  v.object({
    abstract: v.string(),
    byline: v.string(),
    column: v.string(),
    des_facet: DesFacetSchema,
    geo_facet: GeoFacetSchema,
    media: v.union([v.array(v.any()), v.string()]),
    org_facet: OrgFacetSchema,
    per_facet: PerFacetSchema,
    published_date: v.string(),
    section: v.string(),
    source: v.string(),
    title: v.string(),
    url: v.string(),
  }),
)

export type Article = v.InferOutput<typeof ArticleSchema>

export const ArticleWithCountTypeSchema = v.partial(
  v.object({
    abstract: v.string(),
    byline: v.string(),
    column: v.string(),
    count_type: v.string(),
    des_facet: DesFacetSchema,
    geo_facet: GeoFacetSchema,
    media: v.array(
      v.partial(
        v.object({
          caption: v.string(),
          copyright: v.string(),
          'media-metadata': v.partial(
            v.object({
              format: v.string(),
              height: v.pipe(v.number(), v.integer()),
              url: v.string(),
              width: v.pipe(v.number(), v.integer()),
            }),
          ),
          subtype: v.string(),
          type: v.string(),
        }),
      ),
    ),
    org_facet: OrgFacetSchema,
    per_facet: PerFacetSchema,
    published_date: v.string(),
    section: v.string(),
    source: v.string(),
    title: v.string(),
    url: v.string(),
  }),
)

export type ArticleWithCountType = v.InferOutput<typeof ArticleWithCountTypeSchema>

export const OffSetParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '20',
  ),
  v.metadata({ default: 20 }),
)
export const SectionParamsSchema = v.picklist([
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
export const SharedTypesParamsSchema = v.picklist([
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
export const TimePeriodParamsSchema = v.picklist(['1', '7', '30'])

export const ApiKeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getMostemailedSectionTimePeriodJsonHandler = defineHandler({
  param: v.object({
    section: v.picklist([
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
    'time-period': v.picklist(['1', '7', '30']),
  }),
  response: v.partial(
    v.object({
      copyright: v.string(),
      num_results: v.pipe(v.number(), v.integer()),
      results: v.array(ArticleWithCountTypeSchema),
      status: v.string(),
    }),
  ),
})

export const getMostsharedSectionTimePeriodJsonHandler = defineHandler({
  param: v.object({
    section: v.picklist([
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
    'time-period': v.picklist(['1', '7', '30']),
  }),
  response: v.partial(
    v.object({
      copyright: v.string(),
      num_results: v.pipe(v.number(), v.integer()),
      results: v.array(ArticleSchema),
      status: v.string(),
    }),
  ),
})

export const getMostviewedSectionTimePeriodJsonHandler = defineHandler({
  param: v.object({
    section: v.picklist([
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
    'time-period': v.picklist(['1', '7', '30']),
  }),
  response: v.partial(
    v.object({
      copyright: v.string(),
      num_results: v.pipe(v.number(), v.integer()),
      results: v.array(ArticleSchema),
      status: v.string(),
    }),
  ),
})
