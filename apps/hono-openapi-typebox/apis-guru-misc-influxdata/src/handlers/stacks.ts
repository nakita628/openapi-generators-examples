import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, StackSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(Type.Object({ stacks: Type.Optional(Type.Array(StackSchema)) })),
              ),
            },
          },
          description: 'Influx stacks found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all installed InfluxDB templates',
      tags: ['InfluxDB Templates'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          orgID: Type.String(),
          name: Type.Optional(Type.String()),
          stackID: Type.Optional(Type.String()),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StackSchema)) } },
          description: 'InfluxDB Stack created',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Create a new stack',
      tags: ['InfluxDB Templates'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          orgID: Type.Optional(Type.String()),
          urls: Type.Optional(Type.Array(Type.String())),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StackSchema)) } },
          description: 'The InfluxDB stack',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a stack',
      tags: ['InfluxDB Templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ stack_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stacks/:stack_id',
    describeRoute({
      operationId: 'DeleteStack',
      responses: {
        '204': { description: 'The stack and its associated resources are deleted' },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a stack and associated resources',
      tags: ['InfluxDB Templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ stack_id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ orgID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stacks/:stack_id',
    describeRoute({
      operationId: 'UpdateStack',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StackSchema)) } },
          description: 'Influx stack updated',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update an InfluxDB Stack',
      tags: ['InfluxDB Templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ stack_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          additionalResources: Type.Optional(
            Type.Array(
              Type.Object({
                kind: Type.String(),
                resourceID: Type.String(),
                templateMetaName: Type.Optional(Type.String()),
              }),
            ),
          ),
          description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          templateURLs: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StackSchema)) } },
          description: 'Influx stack uninstalled',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Uninstall an InfluxDB Stack',
      tags: ['InfluxDB Templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ stack_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
