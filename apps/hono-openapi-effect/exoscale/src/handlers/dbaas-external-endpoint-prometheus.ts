import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DbaasEndpointPrometheusPayloadSchema,
  DbaasEndpointExternalPrometheusOutputSchema,
  OperationSchema,
} from '../components'

export const dbaasExternalEndpointPrometheusHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-prometheus/:endpoint-id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DbaasEndpointExternalPrometheusOutputSchema),
              ),
            },
          },
        },
      },
      description: '[BETA] Get Prometheus external integration endpoint settings',
      summary: '',
      operationId: 'get-dbaas-external-endpoint-prometheus',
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
    '/dbaas-external-endpoint-prometheus/:endpoint-id',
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
      description: '[BETA] Update Prometheus external integration endpoint',
      summary: '',
      operationId: 'update-dbaas-external-endpoint-prometheus',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DbaasEndpointPrometheusPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-prometheus/:endpoint-id',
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
      description: '[BETA] Delete Prometheus external integration endpoint',
      summary: '',
      operationId: 'delete-dbaas-external-endpoint-prometheus',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-endpoint-prometheus/:name',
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
      description: '[BETA] Create Prometheus external integration endpoint',
      summary: '',
      operationId: 'create-dbaas-external-endpoint-prometheus',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DbaasEndpointPrometheusPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
