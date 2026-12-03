import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArticleSchema } from '../components'

const t = initTRPC.create()

export const contentRouter = t.router({
  getContentSourceSectionJson: t.procedure
    .input(
      type({
        source: "'all' | 'nyt' | 'iht'",
        section: 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        'copyright?': 'string',
        'num_results?': 'number.integer',
        'results?': type(ArticleSchema).array(),
        'status?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSourceSectionTimePeriodJson: t.procedure
    .input(
      type({
        source: "'all' | 'nyt' | 'iht'",
        section: 'string',
        'time-period': 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        'copyright?': 'string',
        'num_results?': 'number.integer',
        'results?': type(ArticleSchema).array(),
        'status?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
