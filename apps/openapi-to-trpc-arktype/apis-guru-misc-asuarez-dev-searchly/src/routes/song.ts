import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { APIResponseSongSchema } from '../components'

const t = initTRPC.create()

export const songRouter = t.router({
  getSongSearch: t.procedure
    .input(type({ query: 'string' }))
    .output(APIResponseSongSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
