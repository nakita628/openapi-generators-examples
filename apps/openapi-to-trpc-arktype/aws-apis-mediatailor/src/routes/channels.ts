import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListChannelsResponseSchema } from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  getChannels: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
