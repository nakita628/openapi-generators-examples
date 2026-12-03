import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { EnumExternalEndpointTypesSchema } from '../components'

export const dbaasExternalEndpointTypesHandler = new Hono().get(
  '/dbaas-external-endpoint-types',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'endpoint-types?': type(
                  type({
                    'type?': EnumExternalEndpointTypesSchema,
                    'service-types?': 'string[]',
                    'title?': 'string',
                  }),
                ).array(),
              }),
            ),
          },
        },
      },
    },
    description:
      '[BETA] List available external endpoint types and their schemas for DBaaS external integrations',
    summary: '',
    operationId: 'list-dbaas-external-endpoint-types',
  }),
  (c) => { throw new Error('Not implemented') },
)
