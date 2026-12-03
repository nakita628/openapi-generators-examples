import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetGamesResponseSchema, GetTopGamesResponseSchema } from '../components'

const t = initTRPC.create()

export const gamesRouter = t.router({
  getGamesTop: t.procedure
    .input(
      type({
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(GetTopGamesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGames: t.procedure
    .input(type({ 'id?': 'string[]', 'name?': 'string[]', 'igdb_id?': 'string[]' }))
    .output(GetGamesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
