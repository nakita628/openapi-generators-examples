import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ChapterSchemaSchema = Schema.Struct({
  chapter_number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  chapter_summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name_meaning: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name_translation: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name_transliterated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  verses_count: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
})

export type ChapterSchema = Schema.Schema.Type<typeof ChapterSchemaSchema>

export const VerseSchemaSchema = Schema.Struct({
  meaning: Schema.optionalKey(Schema.NullOr(Schema.String)),
  text: Schema.optionalKey(Schema.NullOr(Schema.String)),
  transliteration: Schema.optionalKey(Schema.NullOr(Schema.String)),
  verse_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  word_meanings: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type VerseSchema = Schema.Schema.Type<typeof VerseSchemaSchema>

export const getApiV1ChaptersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_token: Schema.String,
      language: Schema.optionalKey(Schema.Literal('hi')),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChapterSchemaSchema),
})

export const getApiV1ChaptersChapterNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapter_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_token: Schema.String,
      language: Schema.optionalKey(Schema.Literal('hi')),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChapterSchemaSchema),
})

export const getApiV1ChaptersChapterNumberVersesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapter_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_token: Schema.String,
      language: Schema.optionalKey(Schema.Literal('hi')),
    }),
  ),
  response: Schema.toStandardSchemaV1(VerseSchemaSchema),
})

export const getApiV1ChaptersChapterNumberVersesVerseNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapter_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      verse_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_token: Schema.String,
      language: Schema.optionalKey(Schema.Literal('hi')),
    }),
  ),
  response: Schema.toStandardSchemaV1(VerseSchemaSchema),
})

export const getApiV1VersesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_token: Schema.String,
      language: Schema.optionalKey(Schema.Literal('hi')),
    }),
  ),
  response: Schema.toStandardSchemaV1(VerseSchemaSchema),
})

export const postAuthOauthTokenHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.String.annotate({
        description: "Your app's client_id. Get from API dashboard.",
      }),
      client_secret: Schema.String.annotate({
        description: "Your app's client_secret. Get from API dashboard.",
      }),
      grant_type: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('client_credentials')),
      ).annotate({ description: 'Grant Type.' }),
      scope: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('verse chapter')),
      ).annotate({ description: 'The resources that you would like to access.' }),
    }),
  ),
})
