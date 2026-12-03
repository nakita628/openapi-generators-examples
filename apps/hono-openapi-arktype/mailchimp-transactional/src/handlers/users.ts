import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  UsersInfoRequestSchema,
  UsersInfoResponseSchema,
  UsersPing2RequestSchema,
  UsersPing2ResponseSchema,
  UsersPingRequestSchema,
  UsersPingResponseSchema,
  UsersSendersRequestSchema,
  UsersSendersResponseSchema,
  UnauthorizedResponse,
  ServerErrorResponse,
} from '../components'

export const usersHandler = new Hono()
  .post(
    '/users/info',
    describeRoute({
      tags: ['Users'],
      summary: 'Return the information about the API-connected user',
      description:
        'Returns user account information including username, reputation, quota, and historical sending stats',
      operationId: 'users/info',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UsersInfoResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', UsersInfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/ping',
    describeRoute({
      tags: ['Users'],
      summary: 'Validate an API key and respond to a ping',
      description: "Returns 'PONG!'.",
      operationId: 'users/ping',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UsersPingResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', UsersPingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/ping2',
    describeRoute({
      tags: ['Users'],
      summary: 'Validate an API key and respond to a ping (strict JSON parser version)',
      description: 'Validate an API key and respond to a ping (strict JSON parser version)',
      operationId: 'users/ping2',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UsersPing2ResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', UsersPing2RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/senders',
    describeRoute({
      tags: ['Users'],
      summary: 'Return the senders that have tried to use this account',
      description:
        'Returns an array of sender data for each sending address used by the account, both verified and unverified',
      operationId: 'users/senders',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UsersSendersResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', UsersSendersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
