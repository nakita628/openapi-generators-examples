import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DbaasEndpointRsyslogInputUpdateSchema,
  OperationSchema,
  DbaasExternalEndpointRsyslogOutputSchema,
  DbaasEndpointRsyslogInputCreateSchema,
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

export const dbaasExternalEndpointRsyslogHandler = new Hono()
  .post(
    '/dbaas-external-endpoint-rsyslog/:name',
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
      description: '[BETA] Create RSyslog external integration endpoint',
      summary: '',
      operationId: 'create-dbaas-external-endpoint-rsyslog',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('json', toStandardSchemaV1(DbaasEndpointRsyslogInputCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DbaasExternalEndpointRsyslogOutputSchema)),
            },
          },
        },
      },
      description: '[BETA] Get RSyslog external integration endpoint settings',
      summary: '',
      operationId: 'get-dbaas-external-endpoint-rsyslog',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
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
      description: '[BETA] Update RSyslog external integration endpoint',
      summary: '',
      operationId: 'update-dbaas-external-endpoint-rsyslog',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(DbaasEndpointRsyslogInputUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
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
      description: '[BETA] Delete RSyslog external integration endpoint',
      summary: '',
      operationId: 'delete-dbaas-external-endpoint-rsyslog',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
