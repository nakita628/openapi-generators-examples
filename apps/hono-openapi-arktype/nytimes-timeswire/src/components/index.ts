import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ArticleSchema = type({
  'abstract?': 'string',
  'blog_name?': 'string',
  'byline?': 'string',
  'created_date?': 'string',
  'des_facet?': 'string[]',
  'geo_facet?': 'string[]',
  'headline?': 'string',
  'item_type?': 'string',
  'kicker?': 'string',
  'material_type_facet?': 'string',
  'multimedia?': type(
    type({
      'caption?': 'string',
      'copyright?': 'string',
      'format?': 'string',
      'height?': 'number.integer',
      'subtype?': 'string',
      'type?': 'string',
      'url?': 'string',
      'width?': 'number.integer',
    }),
  ).array(),
  'org_facet?': 'string',
  'per_facet?': 'string[]',
  'published_date?': 'string',
  'related_urls?': type(type({ 'suggested_link_text?': 'string', 'url?': 'string' })).array(),
  'section?': 'string',
  'short_url?': 'string',
  'source?': 'string',
  'subsection?': 'string',
  'thumbnail_standard?': 'string',
  'title?': 'string',
  'updated_date?': 'string',
  'url?': 'string',
}).configure({ ref: 'Article' })

export type Article = typeof ArticleSchema.infer

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
