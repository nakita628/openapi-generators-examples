import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const dbaasSettingsPgHandler = new Hono().get(
  '/dbaas-settings-pg',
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
                  'pg?': type({
                    'properties?': type({}),
                    'additionalProperties?': 'boolean',
                    'type?': 'string',
                    'title?': 'string',
                  }).describe('postgresql.conf configuration values'),
                  'pglookout?': type({
                    'properties?': type({}),
                    'additionalProperties?': 'boolean',
                    'type?': 'string',
                    'title?': 'string',
                  }).describe('PGLookout settings'),
                  'pgbouncer?': type({
                    'properties?': type({}),
                    'additionalProperties?': 'boolean',
                    'type?': 'string',
                    'title?': 'string',
                  }).describe('PGBouncer connection pooling settings'),
                  'timescaledb?': type({
                    'properties?': type({}),
                    'additionalProperties?': 'boolean',
                    'type?': 'string',
                    'title?': 'string',
                  }).describe('TimescaleDB extension configuration values'),
                }),
              }),
            ),
          },
        },
      },
    },
    description: 'Get DBaaS PostgreSQL settings',
    summary: 'Get DBaaS PostgreSQL settings',
    operationId: 'get-dbaas-settings-pg',
  }),
  (c) => { throw new Error('Not implemented') },
)
