import { t, type UnwrapSchema } from 'elysia'
import { ProviderDefinitionSchema } from '../../components/schemas'

export const AiGatewayModel = {
  getAIGatewayProvidersResponse200: t.Object({
    providers: t.Optional(t.Record(t.String(), ProviderDefinitionSchema)),
  }),
} as const

export type AiGatewayModel = {
  [k in keyof typeof AiGatewayModel]: UnwrapSchema<(typeof AiGatewayModel)[k]>
}
