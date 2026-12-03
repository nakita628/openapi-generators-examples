import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GameJsonSchema, GamePgnSchema } from '../components'

const t = initTRPC.create()

export const gameRouter = t.router({
  getGameExportGameId: t.procedure
    .input(
      type({
        gameId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        'moves?': 'boolean',
        'pgnInJson?': 'boolean',
        'tags?': 'boolean',
        'clocks?': 'boolean',
        'evals?': 'boolean',
        'accuracy?': 'boolean',
        'opening?': 'boolean',
        'division?': 'boolean',
        'literate?': 'boolean',
        'withBookmarked?': 'boolean',
      }),
    )
    .output(type(GamePgnSchema).or(GameJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
