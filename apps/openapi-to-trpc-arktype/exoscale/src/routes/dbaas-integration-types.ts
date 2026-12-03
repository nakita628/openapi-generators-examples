import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DbaasIntegrationTypeSchema } from '../components'

const t = initTRPC.create()

export const dbaasIntegrationTypesRouter = t.router({
  getDbaasIntegrationTypes: t.procedure
    .output(type({ 'dbaas-integration-types?': type(DbaasIntegrationTypeSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
