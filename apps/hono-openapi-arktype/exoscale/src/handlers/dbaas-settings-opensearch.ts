import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const dbaasSettingsOpensearchHandler = new Hono().get(
  '/dbaas-settings-opensearch',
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
                  'opensearch?': type({
                    'properties?': type({}),
                    'additionalProperties?': 'boolean',
                    'type?': 'string',
                    'title?': 'string',
                  }).describe('OpenSearch configuration values'),
                }),
              }),
            ),
          },
        },
      },
    },
    description: 'Get DBaaS OpenSearch settings',
    summary: 'Get DBaaS OpenSearch settings',
    operationId: 'get-dbaas-settings-opensearch',
  }),
  (c) => { throw new Error('Not implemented') },
)
