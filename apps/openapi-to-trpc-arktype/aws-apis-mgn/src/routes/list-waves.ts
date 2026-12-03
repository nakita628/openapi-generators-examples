import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BooleanSchema, ListWavesResponseSchema, WaveIDsFilterSchema } from '../components'

const t = initTRPC.create()

export const ListWavesRouter = t.router({
  postListWaves: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type({
          'isArchived?': type(BooleanSchema).and(
            type('unknown').describe('Filter waves list by archival status.'),
          ),
          'waveIDs?': type(WaveIDsFilterSchema).and(
            type('unknown').describe('Filter waves list by wave ID.'),
          ),
        }).describe('Waves list filters.'),
      }),
    )
    .output(ListWavesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
