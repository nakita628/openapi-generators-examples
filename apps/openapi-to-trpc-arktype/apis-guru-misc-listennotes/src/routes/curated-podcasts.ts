import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CuratedListFullSchema, GetCuratedPodcastsResponseSchema } from '../components'

const t = initTRPC.create()

export const curatedPodcastsRouter = t.router({
  getCuratedPodcasts: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(GetCuratedPodcastsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCuratedPodcastsId: t.procedure
    .input(type({ id: 'string' }))
    .output(CuratedListFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
