import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { ProviderDefinitionSchema, ErrorResponse } from '../components'

export const aiGatewayHandler = new Hono().get(
  '/ai-gateway/providers',
  describeRoute({
    operationId: 'getAIGatewayProviders',
    summary: 'List AI Gateway providers and models',
    tags: ['aiGateway'],
    security: [],
    responses: {
      '200': {
        description: 'The mapping of providers and supported models',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(v.object({ providers: v.record(v.string(), ProviderDefinitionSchema) })),
            ),
          },
        },
      },
      default: ErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
