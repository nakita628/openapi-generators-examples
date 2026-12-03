import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DbaasExternalIntegrationSchema, DbaasServiceNameSchema } from '../components'

export const dbaasExternalIntegrationsHandler = new Hono().get(
  '/dbaas-external-integrations/:service-name',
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
                  'external-integrations': Schema.optionalKey(
                    Schema.Array(DbaasExternalIntegrationSchema),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
    description: '[BETA] List all DBaaS connections between services and external endpoints',
    summary: '',
    operationId: 'list-dbaas-external-integrations',
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
  ),
  (c) => { throw new Error('Not implemented') },
)
