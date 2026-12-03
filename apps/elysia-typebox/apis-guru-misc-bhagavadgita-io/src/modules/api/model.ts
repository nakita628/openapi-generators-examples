import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getApiV1ChaptersQuery: t.Object({
    access_token: t.String(),
    language: t.Optional(t.Literal('hi')),
  }),
  getApiV1ChaptersByChapter_numberParams: t.Object({
    chapter_number: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
          t.UnionEnum([1, 2, 3], { default: 1 }),
        ]),
      )
      .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  getApiV1ChaptersByChapter_numberQuery: t.Object({
    access_token: t.String(),
    language: t.Optional(t.Literal('hi')),
  }),
  getApiV1ChaptersByChapter_numberVersesParams: t.Object({
    chapter_number: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
          t.UnionEnum([1, 2, 3], { default: 1 }),
        ]),
      )
      .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  getApiV1ChaptersByChapter_numberVersesQuery: t.Object({
    access_token: t.String(),
    language: t.Optional(t.Literal('hi')),
  }),
  getApiV1ChaptersByChapter_numberVersesByVerse_numberParams: t.Object({
    chapter_number: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
          t.UnionEnum([1, 2, 3], { default: 1 }),
        ]),
      )
      .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    verse_number: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
          t.UnionEnum([1, 2, 3], { default: 1 }),
        ]),
      )
      .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  getApiV1ChaptersByChapter_numberVersesByVerse_numberQuery: t.Object({
    access_token: t.String(),
    language: t.Optional(t.Literal('hi')),
  }),
  getApiV1VersesQuery: t.Object({
    access_token: t.String(),
    language: t.Optional(t.Literal('hi')),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
