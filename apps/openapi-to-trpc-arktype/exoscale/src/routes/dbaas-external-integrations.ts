import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DbaasExternalIntegrationSchema, DbaasServiceNameSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalIntegrationsRouter = t.router({
  getDbaasExternalIntegrationsServiceName: t.procedure
    .input(type({ 'service-name': DbaasServiceNameSchema }))
    .output(type({ 'external-integrations?': type(DbaasExternalIntegrationSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
