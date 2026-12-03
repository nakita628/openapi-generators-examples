import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiKeyParamSchema, FilterParamSchema, UDPRNResponseSchema } from '../components'

const t = initTRPC.create()

export const udprnRouter = t.router({
  getUdprnUdprn: t.procedure
    .input(type({ udprn: 'string', 'api_key?': ApiKeyParamSchema, 'filter?': FilterParamSchema }))
    .output(UDPRNResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
