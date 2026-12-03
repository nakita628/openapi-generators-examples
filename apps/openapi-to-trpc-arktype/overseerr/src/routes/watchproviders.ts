import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WatchProviderDetailsSchema, WatchProviderRegionSchema } from '../components'

const t = initTRPC.create()

export const watchprovidersRouter = t.router({
  getWatchprovidersRegions: t.procedure
    .output(type(WatchProviderRegionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatchprovidersMovies: t.procedure
    .input(type({ watchRegion: 'string' }))
    .output(type(WatchProviderDetailsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatchprovidersTv: t.procedure
    .input(type({ watchRegion: 'string' }))
    .output(type(WatchProviderDetailsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
