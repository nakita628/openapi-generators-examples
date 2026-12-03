import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetServiceEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const serviceEndpointRouter = t.router({
  getServiceEndpoint: t.procedure
    .input(type({ 'serviceType?': "'CUPS' | 'LNS'" }))
    .output(GetServiceEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
