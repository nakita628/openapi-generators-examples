import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ChapterSchemaSchema, VerseSchemaSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Chapters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String,
          language: Schema.optionalKey(Schema.Literal('hi')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChapterSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChaptersChapterNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String,
          chapter_number: Schema.Literals([1, 2, 3]).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          language: Schema.optionalKey(Schema.Literal('hi')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChapterSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChaptersChapterNumberVerses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String,
          chapter_number: Schema.Literals([1, 2, 3]).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          language: Schema.optionalKey(Schema.Literal('hi')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChaptersChapterNumberVersesVerseNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String,
          chapter_number: Schema.Literals([1, 2, 3]).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          verse_number: Schema.Literals([1, 2, 3]).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          language: Schema.optionalKey(Schema.Literal('hi')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Verses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String,
          language: Schema.optionalKey(Schema.Literal('hi')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
