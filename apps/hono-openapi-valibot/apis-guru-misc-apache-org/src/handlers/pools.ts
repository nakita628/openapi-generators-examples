import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        order_by: v.optional(v.string()),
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
    validator('param', v.object({ pool_name: v.string() })),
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
    validator('param', v.object({ pool_name: v.string() })),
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
    validator('param', v.object({ pool_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          update_mask: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', PoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
