import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProviderDefinitionSchema } from '../components'

const t = initTRPC.create()

export const aiGatewayRouter = t.router({
  getAiGatewayProviders: t.procedure
    .output(type({ 'providers?': type({ '[string]': ProviderDefinitionSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
