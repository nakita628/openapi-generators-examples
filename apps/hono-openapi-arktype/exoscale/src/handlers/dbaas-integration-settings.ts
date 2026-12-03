import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const dbaasIntegrationSettingsHandler = new Hono().get(
  '/dbaas-integration-settings/:integration-type/:source-type/:dest-type',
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
                  'properties?': type({}),
                  'additionalProperties?': 'boolean',
                  'type?': 'string',
                  'title?': 'string',
                }).describe(
                  'The JSON schema representing the settings for the given integration type, source, and destination service types.',
                ),
              }),
            ),
          },
        },
      },
    },
    description: '[BETA] Get DBaaS integration settings',
    summary: '',
    operationId: 'list-dbaas-integration-settings',
  }),
  validator(
    'param',
    type({ 'integration-type': 'string', 'source-type': 'string', 'dest-type': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
