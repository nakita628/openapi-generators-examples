import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EnvImpactReportSchema } from '../components'

const t = initTRPC.create()

export const envImpactRouter = t.router({
  getEnvImpactPeriod: t.procedure
    .input(type({ period: 'string' }))
    .output(EnvImpactReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
