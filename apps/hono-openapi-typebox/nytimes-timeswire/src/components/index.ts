import { Type, type Static } from 'typebox'

export const ArticleSchema = Type.Object(
  {
    abstract: Type.Optional(Type.String()),
    blog_name: Type.Optional(Type.String()),
    byline: Type.Optional(Type.String()),
    created_date: Type.Optional(Type.String()),
    des_facet: Type.Optional(Type.Array(Type.String())),
    geo_facet: Type.Optional(Type.Array(Type.String())),
    headline: Type.Optional(Type.String()),
    item_type: Type.Optional(Type.String()),
    kicker: Type.Optional(Type.String()),
    material_type_facet: Type.Optional(Type.String()),
    multimedia: Type.Optional(
      Type.Array(
        Type.Object({
          caption: Type.Optional(Type.String()),
          copyright: Type.Optional(Type.String()),
          format: Type.Optional(Type.String()),
          height: Type.Optional(Type.Integer()),
          subtype: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          url: Type.Optional(Type.String()),
          width: Type.Optional(Type.Integer()),
        }),
      ),
    ),
    org_facet: Type.Optional(Type.String()),
    per_facet: Type.Optional(Type.Array(Type.String())),
    published_date: Type.Optional(Type.String()),
    related_urls: Type.Optional(
      Type.Array(
        Type.Object({
          suggested_link_text: Type.Optional(Type.String()),
          url: Type.Optional(Type.String()),
        }),
      ),
    ),
    section: Type.Optional(Type.String()),
    short_url: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    subsection: Type.Optional(Type.String()),
    thumbnail_standard: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    updated_date: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Article' },
)

export type Article = Static<typeof ArticleSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
