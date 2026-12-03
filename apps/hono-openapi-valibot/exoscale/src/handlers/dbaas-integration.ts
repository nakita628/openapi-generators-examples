import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.object({ settings: v.pipe(v.object({}), v.description('Integration settings')) }),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
      v.object({
        'integration-type': v.pipe(EnumIntegrationTypesSchema, v.description('Integration type')),
        'source-service': v.pipe(DbaasServiceNameSchema, v.description('A source service')),
        'dest-service': v.pipe(DbaasServiceNameSchema, v.description('A destination service')),
        settings: v.optional(v.pipe(v.object({}), v.description('Integration settings'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
