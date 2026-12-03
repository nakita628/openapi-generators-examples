import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ pool_name: 'string' })),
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
    validator('param', type({ pool_name: 'string' })),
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
    validator('param', type({ pool_name: 'string' })),
    validator(
      'query',
      type({
        'update_mask?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('json', PoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
