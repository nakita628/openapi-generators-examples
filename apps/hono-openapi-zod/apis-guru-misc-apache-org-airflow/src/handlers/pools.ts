import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PoolSchema,
  PoolCollectionSchema,
  AlreadyExistsResponse,
  BadRequestResponse,
  NotFoundResponse,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
} from '../components'

export const poolsHandler = new Hono()
  .get(
    '/pools',
    describeRoute({
      operationId: 'get_pools',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PoolCollectionSchema) } },
          description: 'List of pools.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'List pools',
      tags: ['Pool'],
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
    '/pools',
    describeRoute({
      operationId: 'post_pool',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PoolSchema) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'Create a pool',
      tags: ['Pool'],
    }),
    validator('json', PoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pools/:pool_name',
    describeRoute({
      operationId: 'get_pool',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PoolSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a pool',
      tags: ['Pool'],
    }),
    validator('param', z.object({ pool_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pools/:pool_name',
    describeRoute({
      operationId: 'delete_pool',
      responses: {
        '204': { description: 'Success.' },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a pool',
      tags: ['Pool'],
    }),
    validator('param', z.object({ pool_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pools/:pool_name',
    describeRoute({
      operationId: 'patch_pool',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PoolSchema) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
        '409': AlreadyExistsResponse,
      },
      summary: 'Update a pool',
      tags: ['Pool'],
    }),
    validator('param', z.object({ pool_name: z.string() })),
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
    validator('json', PoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
