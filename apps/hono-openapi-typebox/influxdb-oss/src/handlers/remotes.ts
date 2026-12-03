import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RemoteConnectionSchema,
  RemoteConnectionsSchema,
  RemoteConnectionCreationRequestSchema,
  RemoteConnectionUpdateRequestSchema,
  GeneralServerErrorResponse,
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

export const remotesHandler = new Hono()
  .get(
    '/remotes',
    describeRoute({
      operationId: 'GetRemoteConnections',
      tags: ['RemoteConnections'],
      summary: 'List all remote connections',
      responses: {
        '200': {
          description: 'List of remote connections',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RemoteConnectionsSchema)) },
          },
        },
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          orgID: Type.String(),
          name: Type.Optional(Type.String()),
          remoteURL: Type.Optional(Type.String({ format: 'uri' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/remotes',
    describeRoute({
      operationId: 'PostRemoteConnection',
      tags: ['RemoteConnections'],
      summary: 'Register a new remote connection',
      responses: {
        '201': {
          description: 'Remote connection saved',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RemoteConnectionSchema)) },
          },
        },
        '400': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(RemoteConnectionCreationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/remotes/:remoteID',
    describeRoute({
      operationId: 'GetRemoteConnectionByID',
      tags: ['RemoteConnections'],
      summary: 'Retrieve a remote connection',
      responses: {
        '200': {
          description: 'Remote connection',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RemoteConnectionSchema)) },
          },
        },
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ remoteID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/remotes/:remoteID',
    describeRoute({
      operationId: 'DeleteRemoteConnectionByID',
      tags: ['RemoteConnections'],
      summary: 'Delete a remote connection',
      responses: {
        '204': { description: 'Remote connection info deleted.' },
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ remoteID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/remotes/:remoteID',
    describeRoute({
      operationId: 'PatchRemoteConnectionByID',
      tags: ['RemoteConnections'],
      summary: 'Update a remote connection',
      responses: {
        '200': {
          description: 'Updated information saved',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RemoteConnectionSchema)) },
          },
        },
        '400': GeneralServerErrorResponse,
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ remoteID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(RemoteConnectionUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
