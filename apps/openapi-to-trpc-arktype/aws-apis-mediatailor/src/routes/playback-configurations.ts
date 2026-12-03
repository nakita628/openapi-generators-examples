import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListPlaybackConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const playbackConfigurationsRouter = t.router({
  getPlaybackConfigurations: t.procedure
    .input(
      type({
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
        'NextToken?': 'string',
      }),
    )
    .output(ListPlaybackConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
