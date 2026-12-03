import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DbaasEndpointOpensearchOutputSchema,
  DbaasEndpointOpensearchInputUpdateSchema,
  OperationSchema,
  DbaasEndpointOpensearchInputCreateSchema,
} from '../components'

export const dbaasExternalEndpointOpensearchHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(DbaasEndpointOpensearchOutputSchema) },
          },
        },
      },
      description: '[BETA] Get OpenSearch Logs external integration endpoint settings',
      summary: '',
      operationId: 'get-dbaas-external-endpoint-opensearch',
    }),
    validator('param', type({ 'endpoint-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '[BETA] Update OpenSearch Logs external integration endpoint',
      summary: '',
      operationId: 'update-dbaas-external-endpoint-opensearch',
    }),
    validator('param', type({ 'endpoint-id': 'string.uuid' })),
    validator('json', DbaasEndpointOpensearchInputUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '[BETA] Delete OpenSearch logs external integration endpoint',
      summary: '',
      operationId: 'delete-dbaas-external-endpoint-opensearch',
    }),
    validator('param', type({ 'endpoint-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-endpoint-opensearch/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '[BETA] Create OpenSearch Logs external integration endpoint',
      summary: '',
      operationId: 'create-dbaas-external-endpoint-opensearch',
    }),
    validator('param', type({ name: 'string' })),
    validator('json', DbaasEndpointOpensearchInputCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
