import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OperationSchema,
  DbaasExternalEndpointDatadogOutputSchema,
  DbaasEndpointDatadogInputCreateSchema,
  DbaasEndpointDatadogInputUpdateSchema,
} from '../components'

export const dbaasExternalEndpointDatadogHandler = new Hono()
  .post(
    '/dbaas-external-endpoint-datadog/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '[BETA] Create DataDog external integration endpoint',
      summary: '',
      operationId: 'create-dbaas-external-endpoint-datadog',
    }),
    validator('param', type({ name: 'string' })),
    validator('json', DbaasEndpointDatadogInputCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-external-endpoint-datadog/:endpoint-id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(DbaasExternalEndpointDatadogOutputSchema) },
          },
        },
      },
      description: '[BETA] Get DataDog external endpoint settings',
      summary: '',
      operationId: 'get-dbaas-external-endpoint-datadog',
    }),
    validator('param', type({ 'endpoint-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-datadog/:endpoint-id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '[BETA] Update DataDog external integration endpoint',
      summary: '',
      operationId: 'update-dbaas-external-endpoint-datadog',
    }),
    validator('param', type({ 'endpoint-id': 'string.uuid' })),
    validator('json', DbaasEndpointDatadogInputUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-datadog/:endpoint-id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '[BETA] Delete DataDog external integration endpoint',
      summary: '',
      operationId: 'delete-dbaas-external-endpoint-datadog',
    }),
    validator('param', type({ 'endpoint-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
