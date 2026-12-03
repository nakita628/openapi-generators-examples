import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EnumExternalEndpointTypesSchema,
  OperationSchema,
  DbaasServiceNameSchema,
} from '../components'

export const dbaasExternalEndpointHandler = new Hono()
  .put(
    '/dbaas-external-endpoint/:source-service-name/attach',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description:
        '[BETA] Create a new DBaaS connection between a DBaaS service and an external service',
      summary: '',
      operationId: 'attach-dbaas-service-to-endpoint',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'source-service-name': DbaasServiceNameSchema })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'dest-endpoint-id': Schema.String.check(Schema.isUUID()).annotate({
            description: 'External endpoint id',
          }),
          type: EnumExternalEndpointTypesSchema.annotate({ description: 'External endpoint type' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint/:source-service-name/detach',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '[BETA] Detach a DBaaS external integration from a service',
      summary: '',
      operationId: 'detach-dbaas-service-from-endpoint',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'source-service-name': DbaasServiceNameSchema })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'integration-id': Schema.String.check(Schema.isUUID()).annotate({
            description: 'External Integration ID',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
