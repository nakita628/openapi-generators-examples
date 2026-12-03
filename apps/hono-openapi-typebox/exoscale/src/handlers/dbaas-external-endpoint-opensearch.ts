import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DbaasEndpointOpensearchOutputSchema,
  DbaasEndpointOpensearchInputUpdateSchema,
  OperationSchema,
  DbaasEndpointOpensearchInputCreateSchema,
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

export const dbaasExternalEndpointOpensearchHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DbaasEndpointOpensearchOutputSchema)),
            },
          },
        },
      },
      description: '[BETA] Get OpenSearch Logs external integration endpoint settings',
      summary: '',
      operationId: 'get-dbaas-external-endpoint-opensearch',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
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
      description: '[BETA] Update OpenSearch Logs external integration endpoint',
      summary: '',
      operationId: 'update-dbaas-external-endpoint-opensearch',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(DbaasEndpointOpensearchInputUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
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
      description: '[BETA] Delete OpenSearch logs external integration endpoint',
      summary: '',
      operationId: 'delete-dbaas-external-endpoint-opensearch',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-endpoint-opensearch/:name',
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
      description: '[BETA] Create OpenSearch Logs external integration endpoint',
      summary: '',
      operationId: 'create-dbaas-external-endpoint-opensearch',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('json', toStandardSchemaV1(DbaasEndpointOpensearchInputCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
