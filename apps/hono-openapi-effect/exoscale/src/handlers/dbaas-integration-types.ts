import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { DbaasIntegrationTypeSchema } from '../components'

export const dbaasIntegrationTypesHandler = new Hono().get(
  '/dbaas-integration-types',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  'dbaas-integration-types': Schema.optionalKey(
                    Schema.Array(DbaasIntegrationTypeSchema),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
    description: '[BETA] Get DBaaS integration types',
    summary: '',
    operationId: 'list-dbaas-integration-types',
  }),
  (c) => { throw new Error('Not implemented') },
)
