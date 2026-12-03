import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ArticleSchema = v.partial(
  v.object({
    abstract: v.string(),
    byline: v.string(),
    created_date: v.string(),
    des_facet: v.array(v.string()),
    geo_facet: v.array(v.string()),
    item_type: v.string(),
    kicker: v.string(),
    material_type_facet: v.string(),
    multimedia: v.array(
      v.partial(
        v.object({
          caption: v.string(),
          copyright: v.string(),
          format: v.string(),
          height: v.pipe(v.number(), v.integer()),
          subtype: v.string(),
          type: v.string(),
          url: v.string(),
          width: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
    org_facet: v.array(v.string()),
    per_facet: v.array(v.string()),
    published_date: v.string(),
    related_urls: v.array(
      v.partial(v.object({ suggested_link_text: v.string(), url: v.string() })),
    ),
    section: v.string(),
    short_url: v.string(),
    subsection: v.string(),
    thumbnail_standard: v.string(),
    title: v.string(),
    updated_date: v.string(),
    url: v.string(),
  }),
)

export type Article = v.InferOutput<typeof ArticleSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getSectionFormatHandler = defineHandler({
  param: v.object({
    section: v.picklist([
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
    format: v.picklist(['json', 'jsonp']),
  }),
  query: v.partial(v.object({ callback: v.string() })),
  response: v.partial(v.object({ results: v.array(ArticleSchema) })),
})
