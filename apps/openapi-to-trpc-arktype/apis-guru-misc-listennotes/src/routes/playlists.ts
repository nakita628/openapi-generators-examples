import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PlaylistResponseSchema, PlaylistsResponseSchema } from '../components'

const t = initTRPC.create()

export const playlistsRouter = t.router({
  getPlaylists: t.procedure
    .input(
      type({
        'sort?': "'recent_added_first' | 'oldest_added_first' | 'name_a_to_z' | 'name_z_to_a'",
        'page?': 'number.integer',
      }),
    )
    .output(PlaylistsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsId: t.procedure
    .input(
      type({
        id: 'string',
        'type?': "'episode_list' | 'podcast_list'",
        'last_timestamp_ms?': 'number.integer',
        'sort?':
          "'recent_added_first' | 'oldest_added_first' | 'recent_published_first' | 'oldest_published_first'",
      }),
    )
    .output(PlaylistResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
