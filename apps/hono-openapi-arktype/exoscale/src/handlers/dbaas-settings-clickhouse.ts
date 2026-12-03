import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const dbaasSettingsClickhouseHandler = new Hono().get(
  '/dbaas-settings-clickhouse',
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
                  'clickhouse?': type({
                    'properties?': type({}),
                    'additionalProperties?': 'boolean',
                    'type?': 'string',
                    'title?': 'string',
                  }).describe('ClickHouse configuration values'),
                }),
              }),
            ),
          },
        },
      },
    },
    description: null,
    summary: '[BETA] Get DBaaS ClickHouse settings',
    operationId: 'get-dbaas-settings-clickhouse',
  }),
  (c) => { throw new Error('Not implemented') },
)
