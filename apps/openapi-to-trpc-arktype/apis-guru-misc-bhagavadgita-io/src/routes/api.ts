import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ChapterSchemaSchema, VerseSchemaSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Chapters: t.procedure
    .input(type({ access_token: 'string', 'language?': "'hi'" }))
    .output(ChapterSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChaptersChapterNumber: t.procedure
    .input(type({ access_token: 'string', chapter_number: '1 | 2 | 3', 'language?': "'hi'" }))
    .output(ChapterSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChaptersChapterNumberVerses: t.procedure
    .input(type({ access_token: 'string', chapter_number: '1 | 2 | 3', 'language?': "'hi'" }))
    .output(VerseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChaptersChapterNumberVersesVerseNumber: t.procedure
    .input(
      type({
        access_token: 'string',
        chapter_number: '1 | 2 | 3',
        verse_number: '1 | 2 | 3',
        'language?': "'hi'",
      }),
    )
    .output(VerseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Verses: t.procedure
    .input(type({ access_token: 'string', 'language?': "'hi'" }))
    .output(VerseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
