import * as z from 'zod'

export const ChapterSchemaSchema = z
  .object({
    chapter_number: z.int32().nullable().exactOptional(),
    chapter_summary: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    name_meaning: z.string().nullable().exactOptional(),
    name_translation: z.string().nullable().exactOptional(),
    name_transliterated: z.string().nullable().exactOptional(),
    verses_count: z.int32().nullable().exactOptional(),
  })
  .meta({ ref: 'ChapterSchema' })

export type ChapterSchema = z.infer<typeof ChapterSchemaSchema>

export const VerseSchemaSchema = z
  .object({
    meaning: z.string().nullable().exactOptional(),
    text: z.string().nullable().exactOptional(),
    transliteration: z.string().nullable().exactOptional(),
    verse_number: z.string().nullable().exactOptional(),
    word_meanings: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'VerseSchema' })

export type VerseSchema = z.infer<typeof VerseSchemaSchema>
