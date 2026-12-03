import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AuthorizationSchema,
  AuthorizationPostRequestSchema,
  AuthorizationUpdateRequestSchema,
  AuthorizationsSchema,
  ServerErrorResponse,
} from '../components'

export const authorizationsHandler = new Hono()
  .get(
    '/authorizations',
    describeRoute({
      operationId: 'GetAuthorizations',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthorizationsSchema) } },
          description: 'A list of authorizations',
        },
        default: ServerErrorResponse,
      },
      summary: 'List all authorizations',
      tags: ['Authorizations'],
    }),
    validator(
      'query',
      type({ 'userID?': 'string', 'user?': 'string', 'orgID?': 'string', 'org?': 'string' }),
    ),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorizations',
    describeRoute({
      operationId: 'PostAuthorizations',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AuthorizationSchema) } },
          description: 'Authorization created',
        },
        '400': ServerErrorResponse,
        default: ServerErrorResponse,
      },
      summary: 'Create an authorization',
      tags: ['Authorizations'],
    }),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    validator('json', AuthorizationPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authorizations/:authID',
    describeRoute({
      operationId: 'GetAuthorizationsID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthorizationSchema) } },
          description: 'Authorization details',
        },
        default: ServerErrorResponse,
      },
      summary: 'Retrieve an authorization',
      tags: ['Authorizations'],
    }),
    validator('param', type({ authID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authorizations/:authID',
    describeRoute({
      operationId: 'DeleteAuthorizationsID',
      responses: { '204': { description: 'Authorization deleted' }, default: ServerErrorResponse },
      summary: 'Delete an authorization',
      tags: ['Authorizations'],
    }),
    validator('param', type({ authID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authorizations/:authID',
    describeRoute({
      operationId: 'PatchAuthorizationsID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthorizationSchema) } },
          description: 'The active or inactie authorization',
        },
        default: ServerErrorResponse,
      },
      summary: 'Update an authorization to be active or inactive',
      tags: ['Authorizations'],
    }),
    validator('param', type({ authID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    validator('json', AuthorizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
