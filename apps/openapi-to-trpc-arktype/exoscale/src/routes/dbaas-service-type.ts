import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DbaasServiceTypeSchema } from '../components'

const t = initTRPC.create()

export const dbaasServiceTypeRouter = t.router({
  getDbaasServiceType: t.procedure
    .output(type({ 'dbaas-service-types?': type(DbaasServiceTypeSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasServiceTypeServiceTypeName: t.procedure
    .input(type({ 'service-type-name': 'string' }))
    .output(DbaasServiceTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
