import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const DesFacetSchema = z.xor([z.array(z.any()), z.string()]).meta({ ref: 'DesFacet' })

export type DesFacet = z.infer<typeof DesFacetSchema>

export const GeoFacetSchema = z
  .xor([z.array(z.any()), z.string()])
  .nullable()
  .meta({ ref: 'GeoFacet' })

export type GeoFacet = z.infer<typeof GeoFacetSchema>

export const OrgFacetSchema = z.array(z.any()).nullable().meta({ ref: 'OrgFacet' })

export type OrgFacet = z.infer<typeof OrgFacetSchema>

export const PerFacetSchema = z.array(z.any()).nullable().meta({ ref: 'PerFacet' })

export type PerFacet = z.infer<typeof PerFacetSchema>

export const ArticleSchema = z
  .object({
    abstract: z.string().exactOptional(),
    byline: z.string().exactOptional(),
    column: z.string().exactOptional(),
    des_facet: DesFacetSchema.exactOptional(),
    geo_facet: GeoFacetSchema.exactOptional(),
    media: z.xor([z.array(z.any()), z.string()]).exactOptional(),
    org_facet: OrgFacetSchema.exactOptional(),
    per_facet: PerFacetSchema.exactOptional(),
    published_date: z.string().exactOptional(),
    section: z.string().exactOptional(),
    source: z.string().exactOptional(),
    title: z.string().exactOptional(),
    url: z.string().exactOptional(),
  })
  .meta({ ref: 'Article' })

export type Article = z.infer<typeof ArticleSchema>

export const ArticleWithCountTypeSchema = z
  .object({
    abstract: z.string().exactOptional(),
    byline: z.string().exactOptional(),
    column: z.string().exactOptional(),
    count_type: z.string().exactOptional(),
    des_facet: DesFacetSchema.exactOptional(),
    geo_facet: GeoFacetSchema.exactOptional(),
    media: z
      .array(
        z.object({
          caption: z.string().exactOptional(),
          copyright: z.string().exactOptional(),
          'media-metadata': z
            .object({
              format: z.string().exactOptional(),
              height: z.int().exactOptional(),
              url: z.string().exactOptional(),
              width: z.int().exactOptional(),
            })
            .exactOptional(),
          subtype: z.string().exactOptional(),
          type: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    org_facet: OrgFacetSchema.exactOptional(),
    per_facet: PerFacetSchema.exactOptional(),
    published_date: z.string().exactOptional(),
    section: z.string().exactOptional(),
    source: z.string().exactOptional(),
    title: z.string().exactOptional(),
    url: z.string().exactOptional(),
  })
  .meta({ ref: 'ArticleWithCountType' })

export type ArticleWithCountType = z.infer<typeof ArticleWithCountTypeSchema>

export const OffSetParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .default(20),
)
export const SectionParamsSchema = resolver(
  z.enum([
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
  z.enum([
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
export const TimePeriodParamsSchema = resolver(z.enum(['1', '7', '30']))

export const ApiKeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
