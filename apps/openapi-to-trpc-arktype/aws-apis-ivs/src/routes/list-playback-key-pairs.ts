import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListPlaybackKeyPairsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListPlaybackKeyPairsRouter = t.router({
  postListPlaybackKeyPairs: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListPlaybackKeyPairsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
