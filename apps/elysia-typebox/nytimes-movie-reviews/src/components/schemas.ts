import { t } from 'elysia'

export const CriticSchema = t.Object({
  bio: t.Optional(t.String()),
  display_name: t.Optional(t.String()),
  multimedia: t.Optional(
    t.Object({
      resource: t.Optional(
        t.Object({
          credit: t.Optional(t.String()),
          height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          src: t.Optional(t.String()),
          type: t.Optional(t.String()),
          width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    }),
  ),
  seo_name: t.Optional(t.String()),
  sort_name: t.Optional(t.String()),
  status: t.Optional(t.String()),
})

export const MovieSchema = t.Object({
  byline: t.Optional(t.String()),
  critics_pick: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  date_updated: t.Optional(t.String()),
  display_title: t.Optional(t.String()),
  headline: t.Optional(t.String()),
  link: t.Optional(
    t.Object({
      suggested_link_text: t.Optional(t.String()),
      type: t.Optional(t.String()),
      url: t.Optional(t.String()),
    }),
  ),
  mpaa_rating: t.Optional(t.String()),
  multimedia: t.Optional(
    t.Object({
      resource: t.Optional(
        t.Object({
          height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          src: t.Optional(t.String()),
          type: t.Optional(t.String()),
          width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    }),
  ),
  opening_date: t.Optional(t.String()),
  publication_date: t.Optional(t.String()),
  summary_short: t.Optional(t.String()),
})
