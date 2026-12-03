import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const seerHandler = new Hono().get(
  '/seer/models/',
  describeRoute({
    operationId: 'listSeerModels',
    description:
      'Get list of actively used LLM model names from Seer.\n\nReturns the list of AI models that are currently used in production in Seer.\nThis endpoint does not require authentication and can be used to discover which models Seer uses.\n\nRequests to this endpoint should use the region-specific domain\neg. `us.sentry.io` or `de.sentry.io`',
    summary: 'List Seer AI Models',
    tags: ['Seer'],
    security: [{ auth_token: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  models: Schema.Array(Schema.String).annotate({
                    description: 'Names of the LLM models Seer uses',
                  }),
                }).annotate({
                  description:
                    'Response containing list of actively used LLM model names from Seer.',
                }),
              ),
            ),
          },
        },
        description: '',
      },
    },
    servers: [{ url: 'https://{region}.sentry.io/api/0' }],
  }),
  (c) => { throw new Error('Not implemented') },
)
