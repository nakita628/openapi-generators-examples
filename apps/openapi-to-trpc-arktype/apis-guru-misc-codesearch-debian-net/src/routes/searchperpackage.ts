import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PackageSearchResultSchema } from '../components'

const t = initTRPC.create()

export const searchperpackageRouter = t.router({
  getSearchperpackage: t.procedure
    .input(type({ query: 'string', 'match_mode?': "'literal' | 'regexp'" }))
    .output(type(PackageSearchResultSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
