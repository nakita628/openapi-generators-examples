import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DbaasIntegrationSettingsDatadogSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalIntegrationSettingsDatadogRouter = t.router({
  getDbaasExternalIntegrationSettingsDatadogIntegrationId: t.procedure
    .input(type({ 'integration-id': 'string.uuid' }))
    .output(type({ 'settings?': DbaasIntegrationSettingsDatadogSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasExternalIntegrationSettingsDatadogIntegrationId: t.procedure
    .input(
      type({ 'integration-id': 'string.uuid', 'settings?': DbaasIntegrationSettingsDatadogSchema }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
