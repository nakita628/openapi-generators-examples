import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasIntegrationSchema)),
            },
          },
        },
      },
      description: '[BETA] Get a DBaaS Integration',
      summary: '',
      operationId: 'get-dbaas-integration',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '[BETA] Update a existing DBaaS integration',
      summary: '',
      operationId: 'update-dbaas-integration',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settings: Schema.Struct({}).annotate({ description: 'Integration settings' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '[BETA] Delete a DBaaS Integration',
      summary: '',
      operationId: 'delete-dbaas-integration',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '[BETA] Create a new DBaaS integration between two services',
      summary: '',
      operationId: 'create-dbaas-integration',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'integration-type': EnumIntegrationTypesSchema.annotate({
            description: 'Integration type',
          }),
          'source-service': DbaasServiceNameSchema.annotate({ description: 'A source service' }),
          'dest-service': DbaasServiceNameSchema.annotate({ description: 'A destination service' }),
          settings: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Integration settings' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
