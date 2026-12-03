import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const DesFacetSchema = v.pipe(
  v.union([v.array(v.any()), v.string()]),
  v.metadata({ ref: 'DesFacet' }),
)

export type DesFacet = v.InferOutput<typeof DesFacetSchema>

export const GeoFacetSchema = v.pipe(
  v.nullable(v.union([v.array(v.any()), v.string()])),
  v.metadata({ ref: 'GeoFacet' }),
)

export type GeoFacet = v.InferOutput<typeof GeoFacetSchema>

export const OrgFacetSchema = v.pipe(v.nullable(v.array(v.any())), v.metadata({ ref: 'OrgFacet' }))

export type OrgFacet = v.InferOutput<typeof OrgFacetSchema>

export const PerFacetSchema = v.pipe(v.nullable(v.array(v.any())), v.metadata({ ref: 'PerFacet' }))

export type PerFacet = v.InferOutput<typeof PerFacetSchema>

export const ArticleSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Article' }),
)

export type Article = v.InferOutput<typeof ArticleSchema>

export const ArticleWithCountTypeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ArticleWithCountType' }),
)

export type ArticleWithCountType = v.InferOutput<typeof ArticleWithCountTypeSchema>

export const OffSetParamsSchema = resolver(
  v.pipe(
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
  ),
)
export const SectionParamsSchema = resolver(
  v.picklist([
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
)
export const SharedTypesParamsSchema = resolver(
  v.picklist([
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
)
export const TimePeriodParamsSchema = resolver(v.picklist(['1', '7', '30']))

export const ApiKeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
