import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BannersSchema } from '../components'

const t = initTRPC.create()

export const bannersRouter = t.router({
  getBannersFacets: t.procedure
    .input(type({ 'query?': 'string', facets: 'string | null', 'locale?': 'string | null' }))
    .output(BannersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
