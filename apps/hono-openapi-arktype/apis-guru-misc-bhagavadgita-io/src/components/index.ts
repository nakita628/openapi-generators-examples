import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ChapterSchemaSchema = type({
  'chapter_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'chapter_summary?': 'string | null',
  'name?': 'string | null',
  'name_meaning?': 'string | null',
  'name_translation?': 'string | null',
  'name_transliterated?': 'string | null',
  'verses_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
}).configure({ ref: 'ChapterSchema' })

export type ChapterSchema = typeof ChapterSchemaSchema.infer

export const VerseSchemaSchema = type({
  'meaning?': 'string | null',
  'text?': 'string | null',
  'transliteration?': 'string | null',
  'verse_number?': 'string | null',
  'word_meanings?': 'string | null',
}).configure({ ref: 'VerseSchema' })

export type VerseSchema = typeof VerseSchemaSchema.infer
