import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DbaasExternalEndpointSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointsRouter = t.router({
  getDbaasExternalEndpoints: t.procedure
    .output(type({ 'dbaas-endpoints?': type(DbaasExternalEndpointSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
