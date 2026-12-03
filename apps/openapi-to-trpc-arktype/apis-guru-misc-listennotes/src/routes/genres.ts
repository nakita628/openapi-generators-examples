import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetGenresResponseSchema } from '../components'

const t = initTRPC.create()

export const genresRouter = t.router({
  getGenres: t.procedure
    .input(type({ 'top_level_only?': '0 | 1' }))
    .output(GetGenresResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
