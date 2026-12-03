import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ErskineMayChapterOverviewSchema,
  ErskineMayIndexTermSchema,
  ErskineMayIndexTermSearchResultErskineMaySearchSchema,
  ErskineMayParagraphSearchResultErskineMaySearchSchema,
  ErskineMayPartSchema,
  ErskineMaySectionDetailSchema,
  ErskineMaySectionOverviewSchema,
  ErskineMaySectionSearchResultErskineMaySearchSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiChapterChapterNumber: t.procedure
    .input(type({ chapterNumber: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ErskineMayChapterOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIndexTermBrowse: t.procedure
    .input(
      type({
        'startLetter?': 'string',
        'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ErskineMayIndexTermSearchResultErskineMaySearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIndexTermIndexTermId: t.procedure
    .input(type({ indexTermId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ErskineMayIndexTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPart: t.procedure.output(type(ErskineMayPartSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPartPartNumber: t.procedure
    .input(type({ partNumber: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ErskineMayPartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchIndexTermSearchResultsSearchTerm: t.procedure
    .input(
      type({
        searchTerm: 'string',
        'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ErskineMayIndexTermSearchResultErskineMaySearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchParagraphReference: t.procedure
    .input(type({ reference: 'string' }))
    .output(ErskineMaySectionOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchParagraphSearchResultsSearchTerm: t.procedure
    .input(
      type({
        searchTerm: 'string',
        'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ErskineMayParagraphSearchResultErskineMaySearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchSectionSearchResultsSearchTerm: t.procedure
    .input(
      type({
        searchTerm: 'string',
        'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ErskineMaySectionSearchResultErskineMaySearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSectionSectionId: t.procedure
    .input(type({ sectionId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ErskineMaySectionDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSectionSectionIdStep: t.procedure
    .input(
      type({
        sectionId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        step: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ErskineMaySectionOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
