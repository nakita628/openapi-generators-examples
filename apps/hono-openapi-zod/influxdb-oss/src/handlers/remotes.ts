import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(RemoteConnectionsSchema) } },
        },
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        orgID: z.string(),
        name: z.string().exactOptional(),
        remoteURL: z.url().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(RemoteConnectionSchema) } },
        },
        '400': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('json', RemoteConnectionCreationRequestSchema),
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
          content: { 'application/json': { schema: resolver(RemoteConnectionSchema) } },
        },
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', z.object({ remoteID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ remoteID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(RemoteConnectionSchema) } },
        },
        '400': GeneralServerErrorResponse,
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', z.object({ remoteID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', RemoteConnectionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
