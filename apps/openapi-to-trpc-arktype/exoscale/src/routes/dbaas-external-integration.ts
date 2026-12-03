import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DbaasExternalIntegrationSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalIntegrationRouter = t.router({
  getDbaasExternalIntegrationIntegrationId: t.procedure
    .input(type({ 'integration-id': 'string.uuid' }))
    .output(DbaasExternalIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
