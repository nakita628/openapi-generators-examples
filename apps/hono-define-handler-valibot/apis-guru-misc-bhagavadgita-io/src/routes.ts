import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ChapterSchemaSchema = v.partial(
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
)

export type ChapterSchema = v.InferOutput<typeof ChapterSchemaSchema>

export const VerseSchemaSchema = v.partial(
  v.object({
    meaning: v.nullable(v.string()),
    text: v.nullable(v.string()),
    transliteration: v.nullable(v.string()),
    verse_number: v.nullable(v.string()),
    word_meanings: v.nullable(v.string()),
  }),
)

export type VerseSchema = v.InferOutput<typeof VerseSchemaSchema>

export const getApiV1ChaptersHandler = defineHandler({
  query: v.object({ access_token: v.string(), language: v.optional(v.literal('hi')) }),
  response: ChapterSchemaSchema,
})

export const getApiV1ChaptersChapterNumberHandler = defineHandler({
  param: v.object({
    chapter_number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  query: v.object({ access_token: v.string(), language: v.optional(v.literal('hi')) }),
  response: ChapterSchemaSchema,
})

export const getApiV1ChaptersChapterNumberVersesHandler = defineHandler({
  param: v.object({
    chapter_number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  query: v.object({ access_token: v.string(), language: v.optional(v.literal('hi')) }),
  response: VerseSchemaSchema,
})

export const getApiV1ChaptersChapterNumberVersesVerseNumberHandler = defineHandler({
  param: v.object({
    chapter_number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    verse_number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  query: v.object({ access_token: v.string(), language: v.optional(v.literal('hi')) }),
  response: VerseSchemaSchema,
})

export const getApiV1VersesHandler = defineHandler({
  query: v.object({ access_token: v.string(), language: v.optional(v.literal('hi')) }),
  response: VerseSchemaSchema,
})

export const postAuthOauthTokenHandler = defineHandler({
  form: v.object({
    client_id: v.pipe(v.string(), v.description("Your app's client_id. Get from API dashboard.")),
    client_secret: v.pipe(
      v.string(),
      v.description("Your app's client_secret. Get from API dashboard."),
    ),
    grant_type: v.pipe(v.optional(v.string(), 'client_credentials'), v.description('Grant Type.')),
    scope: v.pipe(
      v.optional(v.string(), 'verse chapter'),
      v.description('The resources that you would like to access.'),
    ),
  }),
})
