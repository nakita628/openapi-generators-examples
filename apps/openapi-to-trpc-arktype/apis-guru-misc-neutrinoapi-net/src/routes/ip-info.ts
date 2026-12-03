import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IPInfoResponseSchema } from '../components'

const t = initTRPC.create()

export const ipInfoRouter = t.router({
  getIpInfo: t.procedure
    .input(type({ ip: 'string', 'reverse-lookup?': 'boolean' }))
    .output(IPInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
