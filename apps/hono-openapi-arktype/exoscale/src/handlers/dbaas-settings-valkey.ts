import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const dbaasSettingsValkeyHandler = new Hono().get(
  '/dbaas-settings-valkey',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'settings?': type({
                  'valkey?': type({
                    'properties?': type({}),
                    'additionalProperties?': 'boolean',
                    'type?': 'string',
                    'title?': 'string',
                  }).describe('Valkey configuration values'),
                }),
              }),
            ),
          },
        },
      },
    },
    description: 'Returns the default settings for Valkey.',
    summary: 'Get DBaaS Valkey settings',
    operationId: 'get-dbaas-settings-valkey',
  }),
  (c) => { throw new Error('Not implemented') },
)
