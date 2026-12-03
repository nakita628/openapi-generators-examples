import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const genresRouter = t.router({
  getGenresMovie: t.procedure
    .input(type({ 'language?': 'string' }))
    .output(type(type({ 'id?': 'number', 'name?': 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenresTv: t.procedure
    .input(type({ 'language?': 'string' }))
    .output(type(type({ 'id?': 'number', 'name?': 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
