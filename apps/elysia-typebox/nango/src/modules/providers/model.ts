import { t, type UnwrapSchema } from 'elysia'
import { ProviderSchema, ProviderTemplateFunctionSchema } from '../../components/schemas'

export const ProvidersModel = {
  getProvidersResponse200: t.Object({ data: t.Array(ProviderSchema) }),
  getProvidersByProviderParams: t.Object({ provider: t.String() }),
  getProvidersByProviderResponse200: t.Object({ data: ProviderSchema }),
  getProvidersByProviderTemplatesParams: t.Object({ provider: t.String() }),
  getProvidersByProviderTemplatesResponse200: t.Object({
    data: t.Array(ProviderTemplateFunctionSchema),
  }),
} as const

export type ProvidersModel = {
  [k in keyof typeof ProvidersModel]: UnwrapSchema<(typeof ProvidersModel)[k]>
}
