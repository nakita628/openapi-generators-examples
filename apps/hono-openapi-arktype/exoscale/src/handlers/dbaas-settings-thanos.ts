import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const dbaasSettingsThanosHandler = new Hono().get(
  '/dbaas-settings-thanos',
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
                  'thanos?': type({
                    'properties?': type({}),
                    'additionalProperties?': 'boolean',
                    'type?': 'string',
                    'title?': 'string',
                  }).describe('Thanos configuration values'),
                }),
              }),
            ),
          },
        },
      },
    },
    description: 'Get DBaaS Thanos settings',
    summary: 'Get DBaaS Thanos settings',
    operationId: 'get-dbaas-settings-thanos',
  }),
  (c) => { throw new Error('Not implemented') },
)
