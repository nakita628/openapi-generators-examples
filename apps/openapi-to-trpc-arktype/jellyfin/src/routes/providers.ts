import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LyricDtoSchema } from '../components'

const t = initTRPC.create()

export const ProvidersRouter = t.router({
  getProvidersLyricsLyricId: t.procedure
    .input(type({ lyricId: 'string' }))
    .output(LyricDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSubtitlesSubtitlesSubtitleId: t.procedure
    .input(type({ subtitleId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
