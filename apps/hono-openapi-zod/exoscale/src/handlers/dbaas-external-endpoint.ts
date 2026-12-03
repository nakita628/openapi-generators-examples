import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ 'source-service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({
        'dest-endpoint-id': z.uuid().meta({ description: 'External endpoint id' }),
        type: EnumExternalEndpointTypesSchema.meta({ description: 'External endpoint type' }),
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
    validator('param', z.object({ 'source-service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({ 'integration-id': z.uuid().meta({ description: 'External Integration ID' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
