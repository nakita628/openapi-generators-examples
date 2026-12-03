import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MovieSchema } from '../components'

const t = initTRPC.create()

export const reviewsRouter = t.router({
  getReviewsSearchJson: t.procedure
    .input(
      type({
        'query?': 'string',
        'critics-pick?': "'Y' | 'N'",
        'reviewer?': 'string',
        'publication-date?': 'string',
        'opening-date?': 'string',
        'offset?': 'number.integer',
        'order?': 'string',
      }),
    )
    .output(
      type({
        'copyright?': 'string',
        'num_results?': 'number.integer',
        'results?': type(MovieSchema).array(),
        'status?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewsResourceTypeJson: t.procedure
    .input(
      type({
        'resource-type': "'all' | 'picks'",
        'offset?': 'number.integer',
        'order?': "'by-title' | 'by-publication-date' | 'by-opening-date'",
      }),
    )
    .output(
      type({
        'copyright?': 'string',
        'num_results?': 'number.integer',
        'results?': type(MovieSchema).array(),
        'status?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
