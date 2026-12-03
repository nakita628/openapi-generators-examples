import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const staticRouter = t.router({
  getStaticWebVideosFilename: t.procedure.input(type({ filename: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStaticWebVideosPrivateFilename: t.procedure
    .input(type({ filename: 'string', 'videoFileToken?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStaticStreamingPlaylistsHlsFilename: t.procedure
    .input(type({ filename: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStaticStreamingPlaylistsHlsPrivateFilename: t.procedure
    .input(
      type({
        filename: 'string',
        'videoFileToken?': 'string',
        'reinjectVideoFileToken?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
