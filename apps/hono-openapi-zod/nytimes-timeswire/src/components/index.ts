import * as z from 'zod'

export const ArticleSchema = z
  .object({
    abstract: z.string().exactOptional(),
    blog_name: z.string().exactOptional(),
    byline: z.string().exactOptional(),
    created_date: z.string().exactOptional(),
    des_facet: z.array(z.string()).exactOptional(),
    geo_facet: z.array(z.string()).exactOptional(),
    headline: z.string().exactOptional(),
    item_type: z.string().exactOptional(),
    kicker: z.string().exactOptional(),
    material_type_facet: z.string().exactOptional(),
    multimedia: z
      .array(
        z.object({
          caption: z.string().exactOptional(),
          copyright: z.string().exactOptional(),
          format: z.string().exactOptional(),
          height: z.int().exactOptional(),
          subtype: z.string().exactOptional(),
          type: z.string().exactOptional(),
          url: z.string().exactOptional(),
          width: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
    org_facet: z.string().exactOptional(),
    per_facet: z.array(z.string()).exactOptional(),
    published_date: z.string().exactOptional(),
    related_urls: z
      .array(
        z.object({
          suggested_link_text: z.string().exactOptional(),
          url: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    section: z.string().exactOptional(),
    short_url: z.string().exactOptional(),
    source: z.string().exactOptional(),
    subsection: z.string().exactOptional(),
    thumbnail_standard: z.string().exactOptional(),
    title: z.string().exactOptional(),
    updated_date: z.string().exactOptional(),
    url: z.string().exactOptional(),
  })
  .meta({ ref: 'Article' })

export type Article = z.infer<typeof ArticleSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
