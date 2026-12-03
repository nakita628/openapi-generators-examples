import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GenreQueryFilterSchema, GenresSchema } from '../components'

const t = initTRPC.create()

export const genresRouter = t.router({
  getGenresAnime: t.procedure
    .input(type({ 'filter?': GenreQueryFilterSchema }))
    .output(GenresSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenresManga: t.procedure
    .input(type({ 'filter?': GenreQueryFilterSchema }))
    .output(GenresSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
