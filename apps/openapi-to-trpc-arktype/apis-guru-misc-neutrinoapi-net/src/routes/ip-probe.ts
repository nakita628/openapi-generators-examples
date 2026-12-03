import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IPProbeResponseSchema } from '../components'

const t = initTRPC.create()

export const ipProbeRouter = t.router({
  getIpProbe: t.procedure
    .input(type({ ip: 'string' }))
    .output(IPProbeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
