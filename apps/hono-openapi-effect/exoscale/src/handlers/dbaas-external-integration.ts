import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DbaasExternalIntegrationSchema } from '../components'

export const dbaasExternalIntegrationHandler = new Hono().get(
  '/dbaas-external-integration/:integration-id',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DbaasExternalIntegrationSchema)),
          },
        },
      },
    },
    description: '[BETA] Get a DBaaS external integration',
    summary: '',
    operationId: 'get-dbaas-external-integration',
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'integration-id': Schema.String.check(Schema.isUUID()) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
