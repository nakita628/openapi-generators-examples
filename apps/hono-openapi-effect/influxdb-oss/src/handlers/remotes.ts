import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RemoteConnectionSchema,
  RemoteConnectionsSchema,
  RemoteConnectionCreationRequestSchema,
  RemoteConnectionUpdateRequestSchema,
  GeneralServerErrorResponse,
} from '../components'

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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoteConnectionsSchema)),
            },
          },
        },
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String,
          name: Schema.optionalKey(Schema.String),
          remoteURL: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoteConnectionSchema)),
            },
          },
        },
        '400': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(RemoteConnectionCreationRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoteConnectionSchema)),
            },
          },
        },
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ remoteID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ remoteID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoteConnectionSchema)),
            },
          },
        },
        '400': GeneralServerErrorResponse,
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ remoteID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RemoteConnectionUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
