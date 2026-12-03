import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const PlaybackRouter = t.router({
  getPlaybackBitrateTest: t.procedure
    .input(
      type({
        'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The bitrate. Defaults to 102400.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
