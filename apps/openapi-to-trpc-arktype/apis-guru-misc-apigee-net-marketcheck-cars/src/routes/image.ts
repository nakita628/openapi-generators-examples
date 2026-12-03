import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CacheImageResponseSchema } from '../components'

const t = initTRPC.create()

export const imageRouter = t.router({
  getImageCacheCarListingIDImageID: t.procedure
    .input(type({ 'api_key?': 'string', listingID: 'string', imageID: 'string' }))
    .output(CacheImageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
