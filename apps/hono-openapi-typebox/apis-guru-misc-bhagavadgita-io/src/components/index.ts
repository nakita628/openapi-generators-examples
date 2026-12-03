import { Type, type Static } from 'typebox'

export const ChapterSchemaSchema = Type.Object(
  {
    chapter_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    chapter_summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name_meaning: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name_translation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name_transliterated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    verses_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ChapterSchema' },
)

export type ChapterSchema = Static<typeof ChapterSchemaSchema>

export const VerseSchemaSchema = Type.Object(
  {
    meaning: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transliteration: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    verse_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    word_meanings: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'VerseSchema' },
)

export type VerseSchema = Static<typeof VerseSchemaSchema>
