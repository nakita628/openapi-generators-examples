import * as v from 'valibot'

export const ChapterSchemaSchema = v.pipe(
  v.partial(
    v.object({
      chapter_number: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      chapter_summary: v.nullable(v.string()),
      name: v.nullable(v.string()),
      name_meaning: v.nullable(v.string()),
      name_translation: v.nullable(v.string()),
      name_transliterated: v.nullable(v.string()),
      verses_count: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'ChapterSchema' }),
)

export type ChapterSchema = v.InferOutput<typeof ChapterSchemaSchema>

export const VerseSchemaSchema = v.pipe(
  v.partial(
    v.object({
      meaning: v.nullable(v.string()),
      text: v.nullable(v.string()),
      transliteration: v.nullable(v.string()),
      verse_number: v.nullable(v.string()),
      word_meanings: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'VerseSchema' }),
)

export type VerseSchema = v.InferOutput<typeof VerseSchemaSchema>
