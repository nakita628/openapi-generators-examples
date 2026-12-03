import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetConsolidatedReportOutputSchema } from '../components'

const t = initTRPC.create()

export const consolidatedReportFormatRouter = t.router({
  getConsolidatedReportFormat: t.procedure
    .input(
      type({
        Format: "'PDF' | 'JSON'",
        'IncludeSharedResources?': 'boolean',
        'NextToken?': type('string').describe(
          'The token to use to retrieve the next set of results.',
        ),
        'MaxResults?': 'number.integer >= 1 & number.integer <= 15',
      }),
    )
    .output(GetConsolidatedReportOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
