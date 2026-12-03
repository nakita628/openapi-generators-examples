import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({ settings: z.object({}).meta({ description: 'Integration settings' }) }),
    ),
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
    validator('param', z.object({ id: z.uuid() })),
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
      z.object({
        'integration-type': EnumIntegrationTypesSchema.meta({ description: 'Integration type' }),
        'source-service': DbaasServiceNameSchema.meta({ description: 'A source service' }),
        'dest-service': DbaasServiceNameSchema.meta({ description: 'A destination service' }),
        settings: z.object({}).meta({ description: 'Integration settings' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
