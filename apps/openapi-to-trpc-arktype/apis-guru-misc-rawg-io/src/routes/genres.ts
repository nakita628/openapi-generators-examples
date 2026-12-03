import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GenreSchema, GenreSingleSchema } from '../components'

const t = initTRPC.create()

export const genresRouter = t.router({
  getGenres: t.procedure
    .input(
      type({ 'ordering?': 'string', 'page?': 'number.integer', 'page_size?': 'number.integer' }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(GenreSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenresId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(GenreSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
