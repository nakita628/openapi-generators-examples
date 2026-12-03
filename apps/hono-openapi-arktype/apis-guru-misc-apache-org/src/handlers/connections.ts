import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConnectionSchema,
  ConnectionCollectionSchema,
  ConnectionTestSchema,
  BadRequestResponse,
  NotFoundResponse,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
} from '../components'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    describeRoute({
      operationId: 'get_connections',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionCollectionSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'List connections',
      tags: ['Connection'],
    }),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order_by?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections',
    describeRoute({
      operationId: 'post_connection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'Create a connection',
      tags: ['Connection'],
    }),
    validator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections/test',
    describeRoute({
      description: 'Test a connection.\n\n*New in version 2.2.0*\n',
      operationId: 'test_connection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionTestSchema) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Test a connection',
      tags: ['Connection'],
    }),
    validator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:connection_id',
    describeRoute({
      operationId: 'get_connection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a connection',
      tags: ['Connection'],
    }),
    validator('param', type({ connection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connections/:connection_id',
    describeRoute({
      operationId: 'delete_connection',
      responses: {
        '204': { description: 'Success.' },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a connection',
      tags: ['Connection'],
    }),
    validator('param', type({ connection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connections/:connection_id',
    describeRoute({
      operationId: 'patch_connection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update a connection',
      tags: ['Connection'],
    }),
    validator('param', type({ connection_id: 'string' })),
    validator(
      'query',
      type({
        'update_mask?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
