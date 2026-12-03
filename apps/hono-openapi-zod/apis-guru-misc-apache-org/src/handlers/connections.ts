import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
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
    validator('param', z.object({ connection_id: z.string() })),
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
    validator('param', z.object({ connection_id: z.string() })),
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
    validator('param', z.object({ connection_id: z.string() })),
    validator(
      'query',
      z.object({
        update_mask: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
