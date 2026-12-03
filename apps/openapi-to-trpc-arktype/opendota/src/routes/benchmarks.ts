import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BenchmarksResponseSchema } from '../components'

const t = initTRPC.create()

export const benchmarksRouter = t.router({
  getBenchmarks: t.procedure
    .input(type({ hero_id: 'string', 'bracket?': 'number.integer', 'role?': "'core' | 'support'" }))
    .output(BenchmarksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
