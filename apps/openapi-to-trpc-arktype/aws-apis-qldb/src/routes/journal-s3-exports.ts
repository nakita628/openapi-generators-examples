import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListJournalS3ExportsResponseSchema } from '../components'

const t = initTRPC.create()

export const journalS3ExportsRouter = t.router({
  getJournalS3Exports: t.procedure
    .input(
      type({
        'max_results?': 'number.integer >= 1 & number.integer <= 100',
        'next_token?': type('string')
          .and(/^[A-Za-z-0-9+\/=]+$/)
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListJournalS3ExportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
