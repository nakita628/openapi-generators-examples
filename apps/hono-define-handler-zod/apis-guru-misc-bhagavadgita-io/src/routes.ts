import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ChapterSchemaSchema = z.object({
  chapter_number: z.int32().nullable().exactOptional(),
  chapter_summary: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  name_meaning: z.string().nullable().exactOptional(),
  name_translation: z.string().nullable().exactOptional(),
  name_transliterated: z.string().nullable().exactOptional(),
  verses_count: z.int32().nullable().exactOptional(),
})

export type ChapterSchema = z.infer<typeof ChapterSchemaSchema>

export const VerseSchemaSchema = z.object({
  meaning: z.string().nullable().exactOptional(),
  text: z.string().nullable().exactOptional(),
  transliteration: z.string().nullable().exactOptional(),
  verse_number: z.string().nullable().exactOptional(),
  word_meanings: z.string().nullable().exactOptional(),
})

export type VerseSchema = z.infer<typeof VerseSchemaSchema>

export const getApiV1ChaptersHandler = defineHandler({
  query: z.object({ access_token: z.string(), language: z.literal('hi').exactOptional() }),
  response: ChapterSchemaSchema,
})

export const getApiV1ChaptersChapterNumberHandler = defineHandler({
  param: z.object({
    chapter_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .default(1),
  }),
  query: z.object({ access_token: z.string(), language: z.literal('hi').exactOptional() }),
  response: ChapterSchemaSchema,
})

export const getApiV1ChaptersChapterNumberVersesHandler = defineHandler({
  param: z.object({
    chapter_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .default(1),
  }),
  query: z.object({ access_token: z.string(), language: z.literal('hi').exactOptional() }),
  response: VerseSchemaSchema,
})

export const getApiV1ChaptersChapterNumberVersesVerseNumberHandler = defineHandler({
  param: z.object({
    chapter_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .default(1),
    verse_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .default(1),
  }),
  query: z.object({ access_token: z.string(), language: z.literal('hi').exactOptional() }),
  response: VerseSchemaSchema,
})

export const getApiV1VersesHandler = defineHandler({
  query: z.object({ access_token: z.string(), language: z.literal('hi').exactOptional() }),
  response: VerseSchemaSchema,
})

export const postAuthOauthTokenHandler = defineHandler({
  form: z.object({
    client_id: z.string().meta({ description: "Your app's client_id. Get from API dashboard." }),
    client_secret: z
      .string()
      .meta({ description: "Your app's client_secret. Get from API dashboard." }),
    grant_type: z.string().default('client_credentials').meta({ description: 'Grant Type.' }),
    scope: z
      .string()
      .default('verse chapter')
      .meta({ description: 'The resources that you would like to access.' }),
  }),
})
