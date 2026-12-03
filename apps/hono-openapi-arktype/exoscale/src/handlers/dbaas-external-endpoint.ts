import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description:
        '[BETA] Create a new DBaaS connection between a DBaaS service and an external service',
      summary: '',
      operationId: 'attach-dbaas-service-to-endpoint',
    }),
    validator('param', type({ 'source-service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      type({
        'dest-endpoint-id': type('string.uuid').describe('External endpoint id'),
        type: EnumExternalEndpointTypesSchema.describe('External endpoint type'),
      }),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '[BETA] Detach a DBaaS external integration from a service',
      summary: '',
      operationId: 'detach-dbaas-service-from-endpoint',
    }),
    validator('param', type({ 'source-service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      type({ 'integration-id': type('string.uuid').describe('External Integration ID') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
