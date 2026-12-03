import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, StackSchema } from '../components'

export const stacksHandler = new Hono()
  .get(
    '/stacks',
    describeRoute({
      operationId: 'ListStacks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ stacks: Schema.optionalKey(Schema.Array(StackSchema)) }),
                ),
              ),
            },
          },
          description: 'Influx stacks found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'List all installed InfluxDB templates',
      tags: ['InfluxDB Templates'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String,
          name: Schema.optionalKey(Schema.String),
          stackID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks',
    describeRoute({
      operationId: 'CreateStack',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StackSchema)) },
          },
          description: 'InfluxDB Stack created',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Create a new stack',
      tags: ['InfluxDB Templates'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          urls: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stacks/:stack_id',
    describeRoute({
      operationId: 'ReadStack',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StackSchema)) },
          },
          description: 'The InfluxDB stack',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a stack',
      tags: ['InfluxDB Templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stacks/:stack_id',
    describeRoute({
      operationId: 'DeleteStack',
      responses: {
        '204': { description: 'The stack and its associated resources are deleted' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a stack and associated resources',
      tags: ['InfluxDB Templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stacks/:stack_id',
    describeRoute({
      operationId: 'UpdateStack',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StackSchema)) },
          },
          description: 'Influx stack updated',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Update an InfluxDB Stack',
      tags: ['InfluxDB Templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          additionalResources: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                kind: Schema.String,
                resourceID: Schema.String,
                templateMetaName: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          templateURLs: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/:stack_id/uninstall',
    describeRoute({
      operationId: 'UninstallStack',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StackSchema)) },
          },
          description: 'Influx stack uninstalled',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Uninstall an InfluxDB Stack',
      tags: ['InfluxDB Templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
