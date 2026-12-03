import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const dbaasSettingsGrafanaHandler = new Hono().get(
  '/dbaas-settings-grafana',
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
                  'grafana?': type({
                    'properties?': type({}),
                    'additionalProperties?': 'boolean',
                    'type?': 'string',
                    'title?': 'string',
                  }).describe('Grafana configuration values'),
                }),
              }),
            ),
          },
        },
      },
    },
    description: 'Get DBaaS Grafana settings',
    summary: 'Get DBaaS Grafana settings',
    operationId: 'get-dbaas-settings-grafana',
  }),
  (c) => { throw new Error('Not implemented') },
)
