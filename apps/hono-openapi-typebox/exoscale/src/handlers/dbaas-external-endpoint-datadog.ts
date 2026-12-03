import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OperationSchema,
  DbaasExternalEndpointDatadogOutputSchema,
  DbaasEndpointDatadogInputCreateSchema,
  DbaasEndpointDatadogInputUpdateSchema,
} from '../components'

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

export const dbaasExternalEndpointDatadogHandler = new Hono()
  .post(
    '/dbaas-external-endpoint-datadog/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '[BETA] Create DataDog external integration endpoint',
      summary: '',
      operationId: 'create-dbaas-external-endpoint-datadog',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('json', toStandardSchemaV1(DbaasEndpointDatadogInputCreateSchema)),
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
              schema: resolver(toStandardSchemaV1(DbaasExternalEndpointDatadogOutputSchema)),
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
      toStandardSchemaV1(Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '[BETA] Update DataDog external integration endpoint',
      summary: '',
      operationId: 'update-dbaas-external-endpoint-datadog',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(DbaasEndpointDatadogInputUpdateSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '[BETA] Delete DataDog external integration endpoint',
      summary: '',
      operationId: 'delete-dbaas-external-endpoint-datadog',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
