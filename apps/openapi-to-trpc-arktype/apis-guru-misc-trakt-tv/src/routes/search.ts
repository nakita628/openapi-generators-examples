import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchIdTypeId: t.procedure
    .input(
      type({
        id_type: "'trakt' | 'imdb' | 'tmdb' | 'tvdb'",
        id: 'string',
        'type?': "'movie' | 'show' | 'episode' | 'person' | 'list'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchType: t.procedure
    .input(
      type({
        type: "'movie' | 'show' | 'episode' | 'person' | 'list'",
        query: 'string',
        body: "'title' | 'tagline' | 'overview' | 'people' | 'translations' | 'aliases' | 'name' | 'biography' | 'description'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
