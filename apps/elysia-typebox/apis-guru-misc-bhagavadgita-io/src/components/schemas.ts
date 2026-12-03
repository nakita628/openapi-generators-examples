import { t } from 'elysia'

export const ChapterSchemaSchema = t.Object({
  chapter_number: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  chapter_summary: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.Union([t.String(), t.Null()])),
  name_meaning: t.Optional(t.Union([t.String(), t.Null()])),
  name_translation: t.Optional(t.Union([t.String(), t.Null()])),
  name_transliterated: t.Optional(t.Union([t.String(), t.Null()])),
  verses_count: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
})

export const VerseSchemaSchema = t.Object({
  meaning: t.Optional(t.Union([t.String(), t.Null()])),
  text: t.Optional(t.Union([t.String(), t.Null()])),
  transliteration: t.Optional(t.Union([t.String(), t.Null()])),
  verse_number: t.Optional(t.Union([t.String(), t.Null()])),
  word_meanings: t.Optional(t.Union([t.String(), t.Null()])),
})
