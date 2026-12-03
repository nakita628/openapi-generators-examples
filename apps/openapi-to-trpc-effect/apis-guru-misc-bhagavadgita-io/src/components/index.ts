import { Schema } from 'effect'

export const ChapterSchemaSchema = Schema.Struct({
  chapter_number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  chapter_summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name_meaning: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name_translation: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name_transliterated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  verses_count: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
})

export type ChapterSchemaSchema = Schema.Schema.Type<typeof ChapterSchemaSchema>

export const VerseSchemaSchema = Schema.Struct({
  meaning: Schema.optionalKey(Schema.NullOr(Schema.String)),
  text: Schema.optionalKey(Schema.NullOr(Schema.String)),
  transliteration: Schema.optionalKey(Schema.NullOr(Schema.String)),
  verse_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  word_meanings: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type VerseSchemaSchema = Schema.Schema.Type<typeof VerseSchemaSchema>
