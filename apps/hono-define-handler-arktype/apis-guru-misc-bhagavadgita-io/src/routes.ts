import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ChapterSchemaSchema = type({
  'chapter_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'chapter_summary?': 'string | null',
  'name?': 'string | null',
  'name_meaning?': 'string | null',
  'name_translation?': 'string | null',
  'name_transliterated?': 'string | null',
  'verses_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
})

export type ChapterSchema = typeof ChapterSchemaSchema.infer

export const VerseSchemaSchema = type({
  'meaning?': 'string | null',
  'text?': 'string | null',
  'transliteration?': 'string | null',
  'verse_number?': 'string | null',
  'word_meanings?': 'string | null',
})

export type VerseSchema = typeof VerseSchemaSchema.infer

export const getApiV1ChaptersHandler = defineHandler({
  query: { '~standard': type({ access_token: 'string', 'language?': "'hi'" })['~standard'] },
  response: { '~standard': ChapterSchemaSchema['~standard'] },
})

export const getApiV1ChaptersChapterNumberHandler = defineHandler({
  param: {
    '~standard': type({
      chapter_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2 | 3'),
    })['~standard'],
  },
  query: { '~standard': type({ access_token: 'string', 'language?': "'hi'" })['~standard'] },
  response: { '~standard': ChapterSchemaSchema['~standard'] },
})

export const getApiV1ChaptersChapterNumberVersesHandler = defineHandler({
  param: {
    '~standard': type({
      chapter_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2 | 3'),
    })['~standard'],
  },
  query: { '~standard': type({ access_token: 'string', 'language?': "'hi'" })['~standard'] },
  response: { '~standard': VerseSchemaSchema['~standard'] },
})

export const getApiV1ChaptersChapterNumberVersesVerseNumberHandler = defineHandler({
  param: {
    '~standard': type({
      chapter_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2 | 3'),
      verse_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2 | 3'),
    })['~standard'],
  },
  query: { '~standard': type({ access_token: 'string', 'language?': "'hi'" })['~standard'] },
  response: { '~standard': VerseSchemaSchema['~standard'] },
})

export const getApiV1VersesHandler = defineHandler({
  query: { '~standard': type({ access_token: 'string', 'language?': "'hi'" })['~standard'] },
  response: { '~standard': VerseSchemaSchema['~standard'] },
})

export const postAuthOauthTokenHandler = defineHandler({
  form: {
    '~standard': type({
      client_id: type('string').describe("Your app's client_id. Get from API dashboard."),
      client_secret: type('string').describe("Your app's client_secret. Get from API dashboard."),
      grant_type: type('string').describe('Grant Type.'),
      scope: type('string').describe('The resources that you would like to access.'),
    })['~standard'],
  },
})
