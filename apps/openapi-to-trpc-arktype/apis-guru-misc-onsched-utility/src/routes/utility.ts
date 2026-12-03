import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ThreadPoolInfoSchema } from '../components'

const t = initTRPC.create()

export const utilityRouter = t.router({
  getUtilityV1HealthHeartbeat: t.procedure.output(type('string')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUtilityV1HealthThreadinfo: t.procedure.output(ThreadPoolInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
