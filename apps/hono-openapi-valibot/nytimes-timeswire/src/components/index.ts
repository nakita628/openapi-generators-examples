import * as v from 'valibot'

export const ArticleSchema = v.pipe(
  v.partial(
    v.object({
      abstract: v.string(),
      blog_name: v.string(),
      byline: v.string(),
      created_date: v.string(),
      des_facet: v.array(v.string()),
      geo_facet: v.array(v.string()),
      headline: v.string(),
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
      org_facet: v.string(),
      per_facet: v.array(v.string()),
      published_date: v.string(),
      related_urls: v.array(
        v.partial(v.object({ suggested_link_text: v.string(), url: v.string() })),
      ),
      section: v.string(),
      short_url: v.string(),
      source: v.string(),
      subsection: v.string(),
      thumbnail_standard: v.string(),
      title: v.string(),
      updated_date: v.string(),
      url: v.string(),
    }),
  ),
  v.metadata({ ref: 'Article' }),
)

export type Article = v.InferOutput<typeof ArticleSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
