import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  providers: Schema.optionalKey(
                    Schema.Record(Schema.String, ProviderDefinitionSchema),
                  ),
                }),
              ),
            ),
          },
        },
      },
      default: ErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
