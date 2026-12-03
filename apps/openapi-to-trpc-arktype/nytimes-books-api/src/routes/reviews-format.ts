import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const reviewsFormatRouter = t.router({
  getReviewsFormat: t.procedure
    .input(
      type({
        format: "'json' | 'jsonp'",
        'isbn?': 'number.integer',
        'title?': 'string',
        'author?': 'string',
        'api-key?': 'string',
      }),
    )
    .output(
      type({
        'copyright?': 'string',
        'num_results?': 'number.integer',
        'results?': type(
          type({
            'book_author?': 'string',
            'book_title?': 'string',
            'byline?': 'string',
            'isbn13?': 'string[]',
            'publication_dt?': 'string',
            'summary?': 'string',
            'url?': 'string',
          }),
        ).array(),
        'status?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
