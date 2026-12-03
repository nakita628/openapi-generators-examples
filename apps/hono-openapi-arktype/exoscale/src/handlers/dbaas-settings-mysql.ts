import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const dbaasSettingsMysqlHandler = new Hono().get(
  '/dbaas-settings-mysql',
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
                  'mysql?': type({
                    'properties?': type({}),
                    'additionalProperties?': 'boolean',
                    'type?': 'string',
                    'title?': 'string',
                  }).describe('mysql.conf configuration values'),
                }),
              }),
            ),
          },
        },
      },
    },
    description: 'Get DBaaS MySQL settings',
    summary: 'Get DBaaS MySQL settings',
    operationId: 'get-dbaas-settings-mysql',
  }),
  (c) => { throw new Error('Not implemented') },
)
