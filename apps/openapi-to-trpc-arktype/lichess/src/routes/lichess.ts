import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OpeningExplorerLichessSchema, SpeedSchema, VariantKeySchema } from '../components'

const t = initTRPC.create()

export const lichessRouter = t.router({
  getLichess: t.procedure
    .input(
      type({
        'variant?': VariantKeySchema,
        'fen?': 'string',
        'play?': 'string',
        'speeds?': type(SpeedSchema).array(),
        'ratings?': type('0 | 1000 | 1200 | 1400 | 1600 | 1800 | 2000 | 2200 | 2500').array(),
        'since?': 'string',
        'until?': 'string',
        'moves?': 'number.integer',
        'topGames?': 'number.integer <= 4',
        'recentGames?': 'number.integer <= 4',
        'history?': 'boolean',
      }),
    )
    .output(OpeningExplorerLichessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
