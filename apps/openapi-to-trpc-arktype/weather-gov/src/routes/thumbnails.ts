import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const thumbnailsRouter = t.router({
  getThumbnailsSatelliteArea: t.procedure
    .input(type({ area: "'a' | 'e' | 'g' | 'h' | 'p' | 's' | 'w'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
