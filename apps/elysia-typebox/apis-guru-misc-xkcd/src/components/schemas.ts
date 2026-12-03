import { t } from 'elysia'

export const ComicSchema = t.Object({
  alt: t.Optional(t.String()),
  day: t.Optional(t.String()),
  img: t.Optional(t.String()),
  link: t.Optional(t.String()),
  month: t.Optional(t.String()),
  news: t.Optional(t.String()),
  num: t.Optional(t.Number()),
  safe_title: t.Optional(t.String()),
  title: t.Optional(t.String()),
  transcript: t.Optional(t.String()),
  year: t.Optional(t.String()),
})
