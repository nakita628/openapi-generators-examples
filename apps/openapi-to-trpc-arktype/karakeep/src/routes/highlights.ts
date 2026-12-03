import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CursorSchema,
  HighlightIdSchema,
  HighlightSchema,
  PaginatedHighlightsSchema,
} from '../components'

const t = initTRPC.create()

export const highlightsRouter = t.router({
  getHighlights: t.procedure
    .input(
      type({
        'limit?': type('number').describe('Maximum number of items to return per page.'),
        'cursor?': CursorSchema,
      }),
    )
    .output(PaginatedHighlightsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHighlights: t.procedure
    .input(
      type({
        bookmarkId: 'string',
        startOffset: 'number',
        endOffset: 'number',
        'color?': "'yellow' | 'red' | 'green' | 'blue'",
        text: 'string | null',
        'prefix?': 'string | null',
        'suffix?': 'string | null',
        note: 'string | null',
      }),
    )
    .output(HighlightSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHighlightsHighlightId: t.procedure
    .input(type({ highlightId: HighlightIdSchema }))
    .output(HighlightSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHighlightsHighlightId: t.procedure
    .input(type({ highlightId: HighlightIdSchema }))
    .output(HighlightSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchHighlightsHighlightId: t.procedure
    .input(
      type({
        highlightId: HighlightIdSchema,
        'color?': "'yellow' | 'red' | 'green' | 'blue'",
        'note?': 'string | null',
      }),
    )
    .output(HighlightSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
