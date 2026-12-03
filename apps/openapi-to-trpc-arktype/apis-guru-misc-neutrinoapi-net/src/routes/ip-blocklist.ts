import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IPBlocklistResponseSchema } from '../components'

const t = initTRPC.create()

export const ipBlocklistRouter = t.router({
  getIpBlocklist: t.procedure
    .input(type({ ip: 'string', 'vpn-lookup?': 'boolean' }))
    .output(IPBlocklistResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
