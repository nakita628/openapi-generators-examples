import { t } from 'elysia'

export const ArticleSchema = t.Object({
  abstract: t.Optional(t.String()),
  blog_name: t.Optional(t.String()),
  byline: t.Optional(t.String()),
  created_date: t.Optional(t.String()),
  des_facet: t.Optional(t.Array(t.String())),
  geo_facet: t.Optional(t.Array(t.String())),
  headline: t.Optional(t.String()),
  item_type: t.Optional(t.String()),
  kicker: t.Optional(t.String()),
  material_type_facet: t.Optional(t.String()),
  multimedia: t.Optional(
    t.Array(
      t.Object({
        caption: t.Optional(t.String()),
        copyright: t.Optional(t.String()),
        format: t.Optional(t.String()),
        height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        subtype: t.Optional(t.String()),
        type: t.Optional(t.String()),
        url: t.Optional(t.String()),
        width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  ),
  org_facet: t.Optional(t.String()),
  per_facet: t.Optional(t.Array(t.String())),
  published_date: t.Optional(t.String()),
  related_urls: t.Optional(
    t.Array(t.Object({ suggested_link_text: t.Optional(t.String()), url: t.Optional(t.String()) })),
  ),
  section: t.Optional(t.String()),
  short_url: t.Optional(t.String()),
  source: t.Optional(t.String()),
  subsection: t.Optional(t.String()),
  thumbnail_standard: t.Optional(t.String()),
  title: t.Optional(t.String()),
  updated_date: t.Optional(t.String()),
  url: t.Optional(t.String()),
})
