import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProviderSchema, ProviderTemplateFunctionSchema } from '../components'

const t = initTRPC.create()

export const providersRouter = t.router({
  getProviders: t.procedure.output(type({ data: type(ProviderSchema).array() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProvidersProvider: t.procedure
    .input(type({ provider: 'string' }))
    .output(type({ data: ProviderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProviderTemplates: t.procedure
    .input(type({ provider: 'string' }))
    .output(type({ data: type(ProviderTemplateFunctionSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
