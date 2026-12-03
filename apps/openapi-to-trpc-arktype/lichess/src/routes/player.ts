import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SpeedSchema, VariantKeySchema } from '../components'

const t = initTRPC.create()

export const playerRouter = t.router({
  getPlayer: t.procedure
    .input(
      type({
        player: 'string',
        color: "'white' | 'black'",
        'variant?': VariantKeySchema,
        'fen?': 'string',
        'play?': 'string',
        'speeds?': type(SpeedSchema).array(),
        'modes?': type("'casual' | 'rated'").array(),
        'since?': 'string',
        'until?': 'string',
        'moves?': 'number.integer',
        'recentGames?': 'number.integer <= 8',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
