import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const repostsRouter = t.router({
  postRepostsPlaylistsPlaylistId: t.procedure
    .input(type({ playlist_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepostsPlaylistsPlaylistId: t.procedure
    .input(type({ playlist_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepostsTracksTrackId: t.procedure.input(type({ track_id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteRepostsTracksTrackId: t.procedure
    .input(type({ track_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
