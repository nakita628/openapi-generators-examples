import { Type, type Static } from 'typebox'

export const ComicSchema = Type.Object(
  {
    alt: Type.Optional(Type.String()),
    day: Type.Optional(Type.String()),
    img: Type.Optional(Type.String()),
    link: Type.Optional(Type.String()),
    month: Type.Optional(Type.String()),
    news: Type.Optional(Type.String()),
    num: Type.Optional(Type.Number()),
    safe_title: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    transcript: Type.Optional(Type.String()),
    year: Type.Optional(Type.String()),
  },
  { ref: 'comic' },
)

export type Comic = Static<typeof ComicSchema>
