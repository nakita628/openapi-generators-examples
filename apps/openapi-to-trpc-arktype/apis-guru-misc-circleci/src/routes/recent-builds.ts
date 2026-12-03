import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BuildsSchema } from '../components'

const t = initTRPC.create()

export const recentBuildsRouter = t.router({
  getRecentBuilds: t.procedure
    .input(type({ 'limit?': 'number.integer <= 100', 'offset?': 'number.integer' }))
    .output(BuildsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
