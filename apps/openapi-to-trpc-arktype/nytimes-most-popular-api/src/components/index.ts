import { type } from 'arktype'

export const DesFacetSchema = type('unknown[] | string')

export type DesFacetSchema = typeof DesFacetSchema.infer

export const GeoFacetSchema = type('unknown[] | string | null')

export type GeoFacetSchema = typeof GeoFacetSchema.infer

export const OrgFacetSchema = type('unknown[] | null')

export type OrgFacetSchema = typeof OrgFacetSchema.infer

export const PerFacetSchema = type('unknown[] | null')

export type PerFacetSchema = typeof PerFacetSchema.infer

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

export type ArticleSchema = typeof ArticleSchema.infer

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

export type ArticleWithCountTypeSchema = typeof ArticleWithCountTypeSchema.infer
