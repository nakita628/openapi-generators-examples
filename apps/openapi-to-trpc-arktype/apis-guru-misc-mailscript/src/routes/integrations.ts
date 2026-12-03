import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetAllIntegrationsResponseSchema } from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure.output(GetAllIntegrationsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIntegrationsIntegration: t.procedure.input(type({ integration: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
