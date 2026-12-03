import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DbaasIntegrationSchema,
  OperationSchema,
  DbaasServiceNameSchema,
  EnumIntegrationTypesSchema,
} from '../components'

export const dbaasIntegrationHandler = new Hono()
  .get(
    '/dbaas-integration/:id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasIntegrationSchema) } },
        },
      },
      description: '[BETA] Get a DBaaS Integration',
      summary: '',
      operationId: 'get-dbaas-integration',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-integration/:id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '[BETA] Update a existing DBaaS integration',
      summary: '',
      operationId: 'update-dbaas-integration',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', type({ settings: type({}).describe('Integration settings') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-integration/:id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '[BETA] Delete a DBaaS Integration',
      summary: '',
      operationId: 'delete-dbaas-integration',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-integration',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '[BETA] Create a new DBaaS integration between two services',
      summary: '',
      operationId: 'create-dbaas-integration',
    }),
    validator(
      'json',
      type({
        'integration-type': EnumIntegrationTypesSchema.describe('Integration type'),
        'source-service': DbaasServiceNameSchema.describe('A source service'),
        'dest-service': DbaasServiceNameSchema.describe('A destination service'),
        'settings?': type({}).describe('Integration settings'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
