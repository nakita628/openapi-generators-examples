import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '[BETA] Create DataDog external integration endpoint',
      summary: '',
      operationId: 'create-dbaas-external-endpoint-datadog',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DbaasEndpointDatadogInputCreateSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasExternalEndpointDatadogOutputSchema)),
            },
          },
        },
      },
      description: '[BETA] Get DataDog external endpoint settings',
      summary: '',
      operationId: 'get-dbaas-external-endpoint-datadog',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-datadog/:endpoint-id',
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
      description: '[BETA] Update DataDog external integration endpoint',
      summary: '',
      operationId: 'update-dbaas-external-endpoint-datadog',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DbaasEndpointDatadogInputUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-datadog/:endpoint-id',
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
      description: '[BETA] Delete DataDog external integration endpoint',
      summary: '',
      operationId: 'delete-dbaas-external-endpoint-datadog',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
