import { t } from 'elysia'

export const DocSchema = t.Object({
  _id: t.Optional(t.String()),
  abstract: t.Optional(t.String()),
  blog: t.Optional(t.Array(t.Unknown())),
  byline: t.Optional(
    t.Object({
      organization: t.Optional(t.String()),
      original: t.Optional(t.String()),
      person: t.Optional(t.Array(t.Unknown())),
    }),
  ),
  document_type: t.Optional(t.String()),
  headline: t.Optional(t.Object({ kicker: t.Optional(t.String()), main: t.Optional(t.String()) })),
  keywords: t.Optional(
    t.Object({
      name: t.Optional(t.String()),
      rank: t.Optional(t.String()),
      value: t.Optional(t.String()),
    }),
  ),
  lead_paragraph: t.Optional(t.String()),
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
  news_desk: t.Optional(t.String()),
  print_page: t.Optional(t.String()),
  pub_date: t.Optional(t.String()),
  section_name: t.Optional(t.String()),
  slideshow_credits: t.Optional(t.String()),
  snippet: t.Optional(t.String()),
  source: t.Optional(t.String()),
  subsection_name: t.Optional(t.String()),
  type_of_material: t.Optional(t.String()),
  web_url: t.Optional(t.String()),
  word_count: t.Optional(t.String()),
})
