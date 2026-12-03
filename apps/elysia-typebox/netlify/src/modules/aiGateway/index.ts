import { Elysia } from 'elysia'
import { ErrorSchema, ProviderDefinitionSchema } from '../../components/schemas'
import { AiGatewayModel } from './model'

export const aiGateway = new Elysia()
  .model({ Error: ErrorSchema, ProviderDefinition: ProviderDefinitionSchema })
  .get('/ai-gateway/providers', () => { throw new Error('Not implemented') }, {
    response: { 200: AiGatewayModel.getAIGatewayProvidersResponse200, default: 'Error' },
    detail: {
      tags: ['aiGateway'],
      summary: 'List AI Gateway providers and models',
      operationId: 'getAIGatewayProviders',
    },
  })
